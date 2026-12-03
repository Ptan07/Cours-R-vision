/**
 * Page matière : QCM regroupés par type (cours, TD, TP) + examen blanc.
 * URL : matiere.html?m=<id-matiere>
 */
(function () {
  "use strict";

  var RC = window.RC;

  function quizUrl(matiereId, quizId, types) {
    var url = "quiz.html?m=" + encodeURIComponent(matiereId) + "&q=" + encodeURIComponent(quizId);
    return types ? url + "&types=" + encodeURIComponent(types) : url;
  }

  function bestScoreNode(matiereId, quizKey) {
    var best = RC.storage.getBest(matiereId, quizKey);
    if (!best) return RC.el("span", { className: "badge badge-muted" }, "Pas encore fait");
    return RC.el("span", { className: "badge badge-" + RC.level(best.pct), title: "Le " + RC.formatDate(best.date) },
      "Meilleur score : " + best.pct + " %");
  }

  function renderQuizRow(matiere, quiz) {
    var n = RC.countQuestions(matiere.id, quiz.id);
    return RC.el("li", { className: "quiz-row" }, [
      RC.el("div", { className: "quiz-row-main" }, [
        RC.el("a", { className: "quiz-row-title", href: quizUrl(matiere.id, quiz.id) }, quiz.titre),
        RC.el("p", { className: "quiz-row-desc" }, quiz.description)
      ]),
      RC.el("div", { className: "quiz-row-side" }, [
        RC.el("span", { className: "quiz-row-count" }, RC.plural(n, "question")),
        bestScoreNode(matiere.id, quiz.id)
      ])
    ]);
  }

  function renderSection(matiere, type) {
    var quizzes = matiere.quizzes.filter(function (q) { return q.type === type; });
    if (!quizzes.length) return null;
    var total = quizzes.reduce(function (sum, q) { return sum + RC.countQuestions(matiere.id, q.id); }, 0);
    return RC.el("section", { className: "section", id: type }, [
      RC.el("div", { className: "section-head" }, [
        RC.el("h2", {}, RC.types[type].plural),
        quizzes.length > 1
          ? RC.el("a", { className: "btn btn-small", href: quizUrl(matiere.id, "tout", type) },
              RC.types[type].mix + " (" + total + " q.)")
          : null
      ]),
      RC.el("ul", { className: "quiz-list" }, quizzes.map(function (q) { return renderQuizRow(matiere, q); }))
    ]);
  }

  /** « les cours, les TD et les TP » selon les types présents dans la matière. */
  function sourcesText(matiere) {
    var names = RC.matiereTypes(matiere).map(function (t) { return RC.types[t].phrase; });
    return names.length > 1 ? names.slice(0, -1).join(", ") + " et " + names[names.length - 1] : names.join("");
  }

  function renderExam(matiere) {
    var total = matiere.quizzes.reduce(function (sum, q) { return sum + RC.countQuestions(matiere.id, q.id); }, 0);
    return RC.el("section", { className: "section exam-box", id: "examen" }, [
      RC.el("h2", {}, "Examen blanc : tout réviser"),
      RC.el("p", {}, "Un QCM qui pioche au hasard dans " + sourcesText(matiere) + " (" + total +
        " questions au total). Tu choisis le nombre de questions et les sources avant de commencer."),
      RC.el("div", { className: "card-actions" }, [
        RC.el("a", { className: "btn btn-primary", href: quizUrl(matiere.id, "tout") }, "Lancer l'examen blanc"),
        bestScoreNode(matiere.id, "tout:" + RC.matiereTypes(matiere).slice().sort().join(","))
      ])
    ]);
  }

  function renderCoursBox(matiere) {
    if (!matiere.cours) return null;
    return RC.el("section", { className: "section fiche-box", id: "cours" }, [
      RC.el("h2", {}, "Fiche de cours"),
      RC.el("p", {}, "Tout le contenu expliqué simplement, partie par partie : principes, commandes commentées, " +
        "schémas d'échanges, pièges et encadrés « À retenir », avec un lien vers le QCM de chaque partie."),
      RC.el("div", { className: "card-actions" }, [
        RC.el("a", { className: "btn btn-primary", href: "cours.html?m=" + encodeURIComponent(matiere.id) }, "Lire la fiche de cours")
      ])
    ]);
  }

  function renderNotesBox(matiere) {
    if (!matiere.notes) return null;
    return RC.el("section", { className: "section fiche-box", id: "notes" }, [
      RC.el("h2", {}, "Notes et bloc-notes"),
      RC.el("p", {}, "La synthèse des documents de référence (recommandations de l'ANSSI, Wi-Fi 6), avec les tableaux " +
        "à connaître, et un bloc-notes personnel enregistré dans ton navigateur pour écrire ce que tu veux retenir."),
      RC.el("div", { className: "card-actions" }, [
        RC.el("a", { className: "btn btn-primary", href: "notes.html?m=" + encodeURIComponent(matiere.id) }, "Lire les notes"),
        RC.el("a", { className: "btn", href: "notes.html?m=" + encodeURIComponent(matiere.id) + "&n=perso" }, "Mon bloc-notes")
      ])
    ]);
  }

  function renderFicheBox(matiere) {
    if (!matiere.fiche) return null;
    return RC.el("section", { className: "section fiche-box", id: "fiche" }, [
      RC.el("h2", {}, "Fiche des formules"),
      RC.el("p", {}, "Toutes les formules du cours, des TD et des TP, avec quand les utiliser, comment les retenir, " +
        "un outil « Quelle formule ? » et un mode entraînement pour les apprendre."),
      RC.el("div", { className: "card-actions" }, [
        RC.el("a", { className: "btn btn-primary", href: "formules.html?m=" + encodeURIComponent(matiere.id) }, "Ouvrir la fiche"),
        RC.el("a", { className: "btn", href: quizUrl(matiere.id, "qcm-formules") }, "QCM : quelle formule ?")
      ])
    ]);
  }

  function render(matiere) {
    document.title = matiere.titre + " · " + RC.config.siteName;
    RC.markNav(matiere.id);
    RC.$("#crumb-matiere").textContent = matiere.titre;
    RC.$("#matiere-code").textContent = matiere.code;
    RC.$("#matiere-titre").textContent = matiere.titre;
    RC.$("#matiere-description").textContent = matiere.description;

    var toc = RC.clear(RC.$("#matiere-toc"));
    Object.keys(RC.types).forEach(function (type) {
      if (matiere.quizzes.some(function (q) { return q.type === type; })) {
        toc.appendChild(RC.el("li", {}, [RC.el("a", { href: "#" + type }, RC.types[type].plural)]));
      }
    });
    toc.appendChild(RC.el("li", {}, [RC.el("a", { href: "#examen" }, "Examen blanc")]));
    if (matiere.fiche) toc.appendChild(RC.el("li", {}, [RC.el("a", { href: "#fiche" }, "Fiche des formules")]));
    if (matiere.cours) toc.appendChild(RC.el("li", {}, [RC.el("a", { href: "#cours" }, "Fiche de cours")]));
    if (matiere.notes) toc.appendChild(RC.el("li", {}, [RC.el("a", { href: "#notes" }, "Notes et bloc-notes")]));

    var content = RC.clear(RC.$("#matiere-content"));
    content.appendChild(renderExam(matiere));
    var coursBox = renderCoursBox(matiere);
    if (coursBox) content.appendChild(coursBox);
    var notesBox = renderNotesBox(matiere);
    if (notesBox) content.appendChild(notesBox);
    var ficheBox = renderFicheBox(matiere);
    if (ficheBox) content.appendChild(ficheBox);
    Object.keys(RC.types).forEach(function (type) {
      var section = renderSection(matiere, type);
      if (section) content.appendChild(section);
    });
  }

  document.addEventListener("DOMContentLoaded", function () {
    var content = RC.$("#matiere-content");
    var matiere = RC.findMatiere(RC.param("m") || (RC.catalogue[0] && RC.catalogue[0].id));
    if (!matiere) {
      RC.showError(content, "Cette matière n'existe pas.");
      return;
    }
    RC.loadMatiere(matiere)
      .then(function () { render(matiere); })
      .catch(function (err) { RC.showError(content, err.message); });
  });
})();
