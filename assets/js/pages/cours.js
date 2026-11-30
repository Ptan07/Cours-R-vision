/**
 * Page « Fiche de cours » : explications structurées d'une matière.
 * URL : cours.html?m=<id-matiere>
 *
 * Les blocs (paragraphe, liste, tableau, code, encadrés, séquence d'échanges)
 * sont décrits dans assets/data/<matiere>/fiche-cours.js.
 */
(function () {
  "use strict";

  var RC = window.RC;
  var matiere = null;

  /* ---------- Texte enrichi : **gras** et `code` ---------- */

  /** Transforme un texte en nœuds, avec **gras** et `code` (sans HTML brut). */
  function inline(text) {
    var fragment = document.createDocumentFragment();
    var pattern = /(\*\*[^*]+\*\*|`[^`]+`)/g;
    var last = 0;
    var match;
    while ((match = pattern.exec(text)) !== null) {
      if (match.index > last) fragment.appendChild(document.createTextNode(text.slice(last, match.index)));
      var token = match[0];
      fragment.appendChild(token[0] === "*"
        ? RC.el("strong", {}, token.slice(2, -2))
        : RC.el("code", {}, token.slice(1, -1)));
      last = match.index + token.length;
    }
    if (last < text.length) fragment.appendChild(document.createTextNode(text.slice(last)));
    return fragment;
  }

  /* ---------- Rendu des blocs ---------- */

  var renderers = {
    p: function (b) {
      return RC.el("p", {}, [inline(b.text)]);
    },

    list: function (b) {
      return RC.el("ul", { className: "cours-list" }, b.items.map(function (item) {
        return RC.el("li", {}, [inline(item)]);
      }));
    },

    steps: function (b) {
      return RC.el("ol", { className: "cours-steps" }, b.items.map(function (item) {
        return RC.el("li", {}, [inline(item)]);
      }));
    },

    table: function (b) {
      return RC.el("div", { className: "table-wrap" }, [
        RC.el("table", { className: "cours-table" }, [
          RC.el("thead", {}, [RC.el("tr", {}, b.head.map(function (h) {
            return RC.el("th", { scope: "col" }, [inline(h)]);
          }))]),
          RC.el("tbody", {}, b.rows.map(function (row) {
            return RC.el("tr", {}, row.map(function (cell) { return RC.el("td", {}, [inline(cell)]); }));
          }))
        ])
      ]);
    },

    code: function (b) {
      var pre = RC.el("pre", { className: "cours-code" }, [RC.el("code", {}, b.code)]);
      var copy = RC.el("button", {
        type: "button",
        className: "btn btn-small copy-btn",
        onclick: function () { copyText(b.code, copy); }
      }, "Copier");
      return RC.el("figure", { className: "code-block" }, [
        RC.el("figcaption", {}, [RC.el("span", {}, b.titre || "Commandes"), copy]),
        pre
      ]);
    },

    retenir: function (b) {
      return RC.el("aside", { className: "callout callout-retenir" }, [
        RC.el("p", { className: "callout-title" }, "À retenir"),
        RC.el("ul", {}, b.items.map(function (item) { return RC.el("li", {}, [inline(item)]); }))
      ]);
    },

    attention: function (b) {
      return RC.el("aside", { className: "callout callout-attention" }, [
        RC.el("p", { className: "callout-title" }, "Attention"),
        RC.el("p", {}, [inline(b.text)])
      ]);
    },

    /** Échange de messages entre acteurs (diagramme de séquence simplifié). */
    sequence: function (b) {
      var cols = b.acteurs.length;
      var grid = RC.el("div", {
        className: "sequence",
        style: "--cols:" + cols,
        role: "list",
        "aria-label": "Échange entre " + b.acteurs.join(", ")
      });
      b.acteurs.forEach(function (name, i) {
        grid.appendChild(RC.el("div", { className: "seq-actor", style: "grid-column:" + (i + 1) + ";grid-row:1" }, name));
        // Ligne de vie verticale de l'acteur
        grid.appendChild(RC.el("div", {
          className: "seq-life",
          "aria-hidden": "true",
          style: "grid-column:" + (i + 1) + ";grid-row:2 / span " + b.messages.length
        }));
      });
      b.messages.forEach(function (m, i) {
        var from = Math.min(m.de, m.a);
        var to = Math.max(m.de, m.a);
        var toRight = m.a > m.de;
        grid.appendChild(RC.el("div", {
          className: "seq-msg " + (toRight ? "to-right" : "to-left"),
          style: "grid-column:" + (from + 1) + " / " + (to + 2) + ";grid-row:" + (i + 2) + ";--span:" + (to - from + 1),
          role: "listitem"
        }, [
          RC.el("span", { className: "seq-text" }, [
            RC.el("span", { className: "seq-num", "aria-hidden": "true" }, String(i + 1)),
            RC.el("span", { className: "sr-only" }, b.acteurs[m.de] + " vers " + b.acteurs[m.a] + " : "),
            RC.el("span", {}, [inline(m.texte)])
          ]),
          RC.el("span", { className: "seq-arrow", "aria-hidden": "true" })
        ]));
      });
      return RC.el("div", { className: "sequence-wrap" }, [grid]);
    }
  };

  function copyText(text, button) {
    var done = function () {
      button.textContent = "Copié";
      setTimeout(function () { button.textContent = "Copier"; }, 1500);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { button.textContent = "Échec"; });
    }
  }

  function renderSection(section) {
    var quiz = section.quiz ? RC.findQuiz(matiere, section.quiz) : null;
    return RC.el("section", { className: "section cours-section", id: "s-" + section.id }, [
      RC.el("h2", {}, section.titre),
      RC.el("div", { className: "cours-body" }, section.blocs.map(function (b) {
        var render = renderers[b.type];
        return render ? render(b) : null;
      })),
      quiz
        ? RC.el("p", { className: "cours-quiz" }, [
            RC.el("a", {
              className: "btn btn-small",
              href: "quiz.html?m=" + encodeURIComponent(matiere.id) + "&q=" + encodeURIComponent(quiz.id)
            }, "S'entraîner : " + quiz.titre)
          ])
        : null
    ]);
  }

  /* ---------- Sommaire et suivi de lecture ---------- */

  function renderToc(cours) {
    var toc = RC.clear(RC.$("#cours-toc"));
    cours.sections.forEach(function (section, i) {
      toc.appendChild(RC.el("li", {}, [
        RC.el("a", { href: "#s-" + section.id, dataset: { section: section.id } }, (i + 1) + ". " + section.titre)
      ]));
    });
  }

  /** Surligne dans le sommaire la partie en cours de lecture. */
  function watchSections() {
    if (!("IntersectionObserver" in window)) return;
    var links = {};
    document.querySelectorAll("#cours-toc a").forEach(function (a) { links[a.dataset.section] = a; });
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        Object.keys(links).forEach(function (id) { links[id].classList.remove("is-current"); });
        var link = links[entry.target.id.replace("s-", "")];
        if (link) link.classList.add("is-current");
      });
    }, { rootMargin: "0px 0px -70% 0px" });
    document.querySelectorAll(".cours-section").forEach(function (s) { observer.observe(s); });
  }

  /* ---------- Initialisation ---------- */

  document.addEventListener("DOMContentLoaded", function () {
    var container = RC.$("#cours-content");
    matiere = RC.findMatiere(RC.param("m") || "wifi-avance");
    if (!matiere) {
      RC.showError(container, "Cette matière n'existe pas.");
      return;
    }

    RC.markNav(matiere.id);
    var crumb = RC.$("#crumb-matiere");
    crumb.textContent = matiere.titre;
    crumb.href = "matiere.html?m=" + encodeURIComponent(matiere.id);
    RC.$("#cours-code").textContent = matiere.titre + " · " + matiere.code;
    RC.$("#cours-titre").textContent = "Fiche de cours · " + matiere.titre;
    RC.$("#print-btn").addEventListener("click", function () { window.print(); });
    RC.$("#qcm-link").href = "matiere.html?m=" + encodeURIComponent(matiere.id);

    RC.loadCours(matiere)
      .then(function (cours) {
        document.title = "Cours · " + matiere.titre + " · " + RC.config.siteName;
        RC.$("#cours-lead").textContent = cours.intro;
        RC.clear(container);
        cours.sections.forEach(function (section) { container.appendChild(renderSection(section)); });
        renderToc(cours);
        watchSections();
        var hash = window.location.hash;
        if (hash) {
          var target = document.getElementById(hash.slice(1));
          if (target) target.scrollIntoView();
        }
      })
      .catch(function (err) { RC.showError(container, err.message); });
  });
})();
