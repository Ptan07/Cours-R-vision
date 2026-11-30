/**
 * Moteur de QCM.
 * URL : quiz.html?m=<matiere>&q=<quiz>      → un QCM précis
 *       quiz.html?m=<matiere>&q=tout&types=cours,td,tp → examen blanc (mélange)
 *
 * Trois écrans : réglages → questions → résultats.
 * Deux modes : entraînement (correction après chaque question)
 *              examen (correction à la fin).
 */
(function () {
  "use strict";

  var RC = window.RC;
  var LETTERS = ["A", "B", "C", "D", "E", "F"];
  var COUNTS = [10, 20, 30, 50];

  var state = {
    matiere: null,
    quizId: null,     // id du quiz, ou "tout"
    types: [],        // sources sélectionnées pour "tout"
    mode: "entrainement",
    questions: [],    // questions du tirage en cours
    index: 0,
    answers: [],      // index du choix donné pour chaque question (ou null)
    isRetry: false    // true quand on refait seulement les erreurs
  };

  var root;

  /* ---------- Préparation des questions ---------- */

  /** Transforme une question brute en question prête à afficher (choix mélangés). */
  function prepare(raw, quiz) {
    var choices = [{ text: raw.correct, correct: true }].concat(
      raw.wrong.map(function (text) { return { text: text, correct: false }; })
    );
    return {
      question: raw.question,
      explanation: raw.explanation,
      choices: RC.shuffle(choices),
      source: quiz
    };
  }

  /** Quiz concernés par le tirage courant. */
  function sourceQuizzes() {
    if (state.quizId !== "tout") return [RC.findQuiz(state.matiere, state.quizId)];
    return state.matiere.quizzes.filter(function (q) { return state.types.indexOf(q.type) !== -1; });
  }

  function availableCount() {
    return sourceQuizzes().reduce(function (sum, q) { return sum + RC.countQuestions(state.matiere.id, q.id); }, 0);
  }

  function buildDraw(count) {
    var pool = [];
    sourceQuizzes().forEach(function (quiz) {
      (RC.banks[state.matiere.id][quiz.id] || []).forEach(function (raw) { pool.push({ raw: raw, quiz: quiz }); });
    });
    return RC.shuffle(pool).slice(0, count).map(function (item) { return prepare(item.raw, item.quiz); });
  }

  /** Clé de stockage du meilleur score. */
  function scoreKey() {
    return state.quizId === "tout" ? "tout:" + state.types.slice().sort().join(",") : state.quizId;
  }

  function quizTitle() {
    if (state.quizId !== "tout") return RC.findQuiz(state.matiere, state.quizId).titre;
    if (state.types.length === RC.matiereTypes(state.matiere).length) return "Examen blanc · tout réviser";
    return "Révision mélangée · " + state.types.map(function (t) { return RC.types[t].label; }).join(" + ");
  }

  /* ---------- Écran 1 : réglages ---------- */

  function renderSetup() {
    var isAll = state.quizId === "tout";
    var quiz = isAll ? null : RC.findQuiz(state.matiere, state.quizId);
    var errorNode = RC.el("p", { className: "field-error", id: "setup-error", role: "alert" });
    var countSelect = RC.el("select", { id: "setup-count", name: "count" });

    function refreshCounts() {
      var total = availableCount();
      var current = countSelect.value;
      RC.clear(countSelect);
      COUNTS.filter(function (n) { return n < total; }).forEach(function (n) {
        countSelect.appendChild(RC.el("option", { value: String(n) }, n + " questions"));
      });
      countSelect.appendChild(RC.el("option", { value: String(total) }, "Toutes (" + total + ")"));
      var wanted = current || (total > 20 ? "20" : String(total));
      countSelect.value = Array.prototype.some.call(countSelect.options, function (o) { return o.value === wanted; })
        ? wanted : String(total);
      RC.$("#setup-available").textContent = RC.plural(total, "question disponible", "questions disponibles");
    }

    var sourcesField = null;
    if (isAll) {
      sourcesField = RC.el("fieldset", { className: "field" }, [
        RC.el("legend", {}, "Sources"),
        RC.el("div", { className: "checks" }, RC.matiereTypes(state.matiere).map(function (type) {
          var n = state.matiere.quizzes
            .filter(function (q) { return q.type === type; })
            .reduce(function (sum, q) { return sum + RC.countQuestions(state.matiere.id, q.id); }, 0);
          return RC.el("label", { className: "check" }, [
            RC.el("input", {
              type: "checkbox", name: "types", value: type,
              checked: state.types.indexOf(type) !== -1,
              onchange: function () {
                state.types = Array.prototype.map.call(
                  root.querySelectorAll("input[name='types']:checked"), function (i) { return i.value; });
                errorNode.textContent = "";
                RC.$("#setup-title").textContent = quizTitle();
                if (state.types.length) refreshCounts();
                else RC.$("#setup-available").textContent = "Aucune source choisie";
              }
            }),
            " " + RC.types[type].plural + " (" + n + " q.)"
          ]);
        }))
      ]);
    }

    var form = RC.el("form", { className: "setup", onsubmit: onStart, novalidate: true }, [
      sourcesField,
      RC.el("div", { className: "field" }, [
        RC.el("label", { for: "setup-count" }, "Nombre de questions"),
        countSelect
      ]),
      RC.el("fieldset", { className: "field" }, [
        RC.el("legend", {}, "Mode"),
        RC.el("label", { className: "check" }, [
          RC.el("input", { type: "radio", name: "mode", value: "entrainement", checked: state.mode === "entrainement" }),
          " Entraînement : correction et explication après chaque question"
        ]),
        RC.el("label", { className: "check" }, [
          RC.el("input", { type: "radio", name: "mode", value: "examen", checked: state.mode === "examen" }),
          " Examen : correction seulement à la fin"
        ])
      ]),
      errorNode,
      RC.el("div", { className: "card-actions" }, [
        RC.el("button", { type: "submit", className: "btn btn-primary" }, "Commencer le QCM"),
        RC.el("a", { className: "btn", href: matiereUrl() }, "Retour à la matière")
      ])
    ]);

    var best = RC.storage.getBest(state.matiere.id, scoreKey());

    RC.clear(root).appendChild(RC.el("div", { className: "panel" }, [
      RC.el("p", { className: "card-kicker" }, isAll ? "Révision mélangée" : RC.types[quiz.type].label),
      RC.el("h1", { id: "setup-title" }, quizTitle()),
      RC.el("p", {}, isAll
        ? "Les questions sont tirées au hasard parmi les sources choisies, et les réponses sont mélangées à chaque fois."
        : quiz.description),
      RC.el("p", { className: "card-meta" }, [
        RC.el("span", { id: "setup-available" }),
        best ? " · Ton meilleur score : " + best.pct + " % (" + best.score + "/" + best.total + ")" : null
      ]),
      form
    ]));

    if (state.types.length || !isAll) refreshCounts();
  }

  function onStart(event) {
    event.preventDefault();
    var error = RC.$("#setup-error");
    if (state.quizId === "tout" && !state.types.length) {
      error.textContent = "Choisis au moins une source.";
      return;
    }
    var count = parseInt(RC.$("#setup-count").value, 10);
    if (!count) {
      error.textContent = "Aucune question disponible pour ce choix.";
      return;
    }
    state.mode = root.querySelector("input[name='mode']:checked").value;
    startRun(buildDraw(count), false);
  }

  function startRun(questions, isRetry) {
    state.questions = questions;
    state.answers = questions.map(function () { return null; });
    state.index = 0;
    state.isRetry = isRetry;
    renderQuestion();
  }

  /* ---------- Écran 2 : questions ---------- */

  function currentScore() {
    return state.answers.reduce(function (sum, answer, i) {
      return sum + (answer !== null && state.questions[i].choices[answer].correct ? 1 : 0);
    }, 0);
  }

  function renderQuestion() {
    var q = state.questions[state.index];
    var total = state.questions.length;
    var answered = state.answers[state.index] !== null;
    var isTraining = state.mode === "entrainement";
    var isLast = state.index === total - 1;

    var choices = RC.el("ol", { className: "choices", role: "list" }, q.choices.map(function (choice, i) {
      return RC.el("li", {}, [
        RC.el("button", {
          type: "button",
          className: "choice",
          dataset: { index: String(i) },
          onclick: function () { choose(i); }
        }, [
          RC.el("span", { className: "choice-letter", "aria-hidden": "true" }, LETTERS[i]),
          RC.el("span", { className: "choice-text" }, choice.text)
        ])
      ]);
    }));

    var nextLabel = isLast ? "Voir les résultats" : isTraining ? "Question suivante" : "Valider et continuer";

    var view = RC.el("div", { className: "panel quiz" }, [
      RC.el("div", { className: "progress-head" }, [
        RC.el("span", {}, "Question " + (state.index + 1) + " sur " + total),
        isTraining ? RC.el("span", {}, "Score : " + currentScore() + " / " + state.index) : RC.el("span", {}, "Mode examen")
      ]),
      RC.el("div", {
        className: "progress", role: "progressbar",
        "aria-valuemin": "0", "aria-valuemax": String(total), "aria-valuenow": String(state.index)
      }, [RC.el("div", { className: "progress-bar", style: "width:" + (state.index / total) * 100 + "%" })]),
      state.quizId === "tout"
        ? RC.el("p", { className: "card-kicker" }, q.source.titre)
        : null,
      RC.el("h1", { className: "question", tabindex: "-1" }, q.question),
      choices,
      RC.el("div", { className: "feedback", id: "feedback", "aria-live": "polite" }),
      RC.el("div", { className: "quiz-nav" }, [
        RC.el("a", { className: "link-quiet", href: "#", onclick: onQuit }, "Abandonner"),
        RC.el("button", {
          type: "button", className: "btn btn-primary", id: "next-btn",
          disabled: !answered, onclick: next
        }, nextLabel)
      ]),
      RC.el("p", { className: "hint" }, "Astuce clavier : touches A à " + LETTERS[q.choices.length - 1] +
        " (ou 1 à " + q.choices.length + ") pour répondre, Entrée pour continuer.")
    ]);

    RC.clear(root).appendChild(view);
    if (answered) paintAnswer();
    RC.$(".question", root).focus();
  }

  function choose(i) {
    var alreadyLocked = state.answers[state.index] !== null && state.mode === "entrainement";
    if (alreadyLocked) return;
    state.answers[state.index] = i;
    paintAnswer();
    RC.$("#next-btn").disabled = false;
    if (state.mode === "entrainement") RC.$("#next-btn").focus();
  }

  /** Met à jour l'affichage des choix selon la réponse donnée. */
  function paintAnswer() {
    var q = state.questions[state.index];
    var answer = state.answers[state.index];
    var buttons = root.querySelectorAll(".choice");

    if (state.mode === "examen") {
      buttons.forEach(function (b, i) {
        b.classList.toggle("is-selected", i === answer);
        b.setAttribute("aria-pressed", i === answer ? "true" : "false");
      });
      return;
    }

    buttons.forEach(function (b, i) {
      b.disabled = true;
      if (q.choices[i].correct) b.classList.add("is-correct");
      else if (i === answer) b.classList.add("is-wrong");
    });

    var good = q.choices[answer].correct;
    var feedback = RC.clear(RC.$("#feedback"));
    feedback.className = "feedback " + (good ? "feedback-good" : "feedback-bad");
    feedback.appendChild(RC.el("p", { className: "feedback-title" }, good ? "Bonne réponse." : "Pas tout à fait."));
    if (!good) {
      var correct = q.choices.filter(function (c) { return c.correct; })[0];
      feedback.appendChild(RC.el("p", {}, ["La bonne réponse : ", RC.el("strong", {}, correct.text)]));
    }
    if (q.explanation) feedback.appendChild(RC.el("p", { className: "feedback-explain" }, q.explanation));
  }

  function next() {
    if (state.answers[state.index] === null) return;
    if (state.index < state.questions.length - 1) {
      state.index += 1;
      renderQuestion();
    } else {
      renderResults();
    }
  }

  function onQuit(event) {
    event.preventDefault();
    if (window.confirm("Abandonner ce QCM ? Ta progression sera perdue.")) renderSetup();
  }

  /* ---------- Écran 3 : résultats ---------- */

  function verdict(pct) {
    if (pct === 100) return "Parfait, rien à redire.";
    if (pct >= 80) return "Très bien, c'est solide.";
    if (pct >= 60) return "Correct, encore un petit effort sur les erreurs.";
    if (pct >= 40) return "Moyen : relis les explications ci-dessous, puis refais tes erreurs.";
    return "À retravailler : reprends le cours puis refais le QCM.";
  }

  function renderReviewItem(q, answer, i) {
    var good = q.choices[answer].correct;
    var correct = q.choices.filter(function (c) { return c.correct; })[0];
    return RC.el("details", { className: "review-item " + (good ? "is-good" : "is-bad"), open: !good }, [
      RC.el("summary", {}, [
        RC.el("span", { className: "review-mark", "aria-label": good ? "Juste" : "Faux" }, good ? "✓" : "✗"),
        RC.el("span", {}, (i + 1) + ". " + q.question)
      ]),
      RC.el("div", { className: "review-body" }, [
        good ? null : RC.el("p", {}, ["Ta réponse : ", RC.el("span", { className: "text-bad" }, q.choices[answer].text)]),
        RC.el("p", {}, ["Bonne réponse : ", RC.el("strong", {}, correct.text)]),
        q.explanation ? RC.el("p", { className: "feedback-explain" }, q.explanation) : null,
        state.quizId === "tout" ? RC.el("p", { className: "card-meta" }, "Source : " + q.source.titre) : null
      ])
    ]);
  }

  function renderResults() {
    var total = state.questions.length;
    var score = currentScore();
    var pct = Math.round((score / total) * 100);
    var isRecord = !state.isRetry && RC.storage.saveIfBest(state.matiere.id, scoreKey(), score, total);
    var mistakes = state.questions.filter(function (q, i) { return !q.choices[state.answers[i]].correct; });

    var level = "is-" + RC.level(pct);

    RC.clear(root).appendChild(RC.el("div", { className: "panel" }, [
      RC.el("p", { className: "card-kicker" }, state.isRetry ? "Résultats · erreurs refaites" : "Résultats"),
      RC.el("h1", {}, quizTitle()),
      RC.el("div", { className: "result " + level }, [
        RC.el("p", { className: "result-score" }, score + " / " + total),
        RC.el("p", { className: "result-pct" }, pct + " %"),
        RC.el("p", {}, verdict(pct)),
        isRecord ? RC.el("p", { className: "badge badge-good" }, "Nouveau meilleur score !") : null
      ]),
      RC.el("div", { className: "card-actions" }, [
        mistakes.length
          ? RC.el("button", {
              type: "button", className: "btn btn-primary",
              onclick: function () { startRun(mistakes.map(function (q) { return prepare(toRaw(q), q.source); }), true); }
            }, "Refaire mes " + RC.plural(mistakes.length, "erreur"))
          : null,
        RC.el("button", { type: "button", className: "btn", onclick: renderSetup }, "Nouveau tirage"),
        RC.el("a", { className: "btn", href: matiereUrl() }, "Retour à la matière")
      ]),
      RC.el("h2", {}, mistakes.length ? "Correction" : "Correction : tout est juste"),
      RC.el("div", { className: "review" }, state.questions.map(function (q, i) {
        return renderReviewItem(q, state.answers[i], i);
      }))
    ]));
    root.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  /** Reconstruit la forme brute d'une question (pour remélanger les choix). */
  function toRaw(q) {
    return {
      question: q.question,
      explanation: q.explanation,
      correct: q.choices.filter(function (c) { return c.correct; })[0].text,
      wrong: q.choices.filter(function (c) { return !c.correct; }).map(function (c) { return c.text; })
    };
  }

  /* ---------- Clavier ---------- */

  function onKeydown(event) {
    if (!root.querySelector(".quiz") || event.ctrlKey || event.metaKey || event.altKey) return;
    var key = event.key.toUpperCase();
    var buttons = root.querySelectorAll(".choice");
    var index = LETTERS.indexOf(key);
    if (index === -1 && /^[1-9]$/.test(key)) index = parseInt(key, 10) - 1;
    if (index >= 0 && index < buttons.length) {
      event.preventDefault();
      choose(index);
    } else if (key === "ENTER" && !RC.$("#next-btn").disabled) {
      if (document.activeElement && document.activeElement.classList.contains("choice")) return;
      event.preventDefault();
      next();
    }
  }

  /* ---------- Initialisation ---------- */

  function matiereUrl() {
    return "matiere.html?m=" + encodeURIComponent(state.matiere.id);
  }

  document.addEventListener("DOMContentLoaded", function () {
    root = RC.$("#quiz-root");
    state.matiere = RC.findMatiere(RC.param("m") || (RC.catalogue[0] && RC.catalogue[0].id));
    state.quizId = RC.param("q") || "tout";

    if (!state.matiere) {
      RC.showError(root, "Cette matière n'existe pas.");
      return;
    }
    if (state.quizId !== "tout" && !RC.findQuiz(state.matiere, state.quizId)) {
      RC.showError(root, "Ce QCM n'existe pas.");
      return;
    }

    var available = RC.matiereTypes(state.matiere);
    var typesParam = (RC.param("types") || available.join(",")).split(",");
    state.types = available.filter(function (t) { return typesParam.indexOf(t) !== -1; });
    RC.markNav(state.matiere.id);

    var crumb = RC.$("#crumb-matiere");
    crumb.textContent = state.matiere.titre;
    crumb.href = matiereUrl();

    RC.loadMatiere(state.matiere)
      .then(function () {
        RC.$("#crumb-quiz").textContent = quizTitle();
        document.title = quizTitle() + " · " + RC.config.siteName;
        renderSetup();
        document.addEventListener("keydown", onKeydown);
      })
      .catch(function (err) { RC.showError(root, err.message); });
  });
})();
