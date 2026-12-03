/**
 * Page « Fiche de cours » : explications structurées d'une matière.
 * URL : cours.html?m=<id-matiere>
 *
 * Les blocs (paragraphe, liste, tableau, code, encadrés, séquence d'échanges)
 * sont décrits dans assets/data/<matiere>/fiche-cours.js et rendus par
 * assets/js/blocks.js (RC.blocks), commun avec la page Notes.
 */
(function () {
  "use strict";

  var RC = window.RC;
  var matiere = null;

  function renderSection(section) {
    var quiz = section.quiz ? RC.findQuiz(matiere, section.quiz) : null;
    return RC.el("section", { className: "section cours-section", id: "s-" + section.id }, [
      RC.el("h2", {}, section.titre),
      RC.blocks.renderAll(section.blocs),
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
