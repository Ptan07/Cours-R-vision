/**
 * Page d'accueil : liste des matières disponibles.
 */
(function () {
  "use strict";

  var RC = window.RC;

  function countByType(matiere) {
    return Object.keys(RC.types)
      .map(function (type) {
        var n = matiere.quizzes.filter(function (q) { return q.type === type; }).length;
        return n ? n + " " + RC.types[type].label : null;
      })
      .filter(Boolean)
      .join(" · ");
  }

  function renderMatiere(matiere) {
    var url = "matiere.html?m=" + encodeURIComponent(matiere.id);
    return RC.el("article", { className: "card card-matiere" }, [
      RC.el("p", { className: "card-kicker" }, matiere.code),
      RC.el("h3", { className: "card-title" }, [RC.el("a", { href: url }, matiere.titre)]),
      RC.el("p", {}, matiere.description),
      RC.el("p", { className: "card-meta" }, countByType(matiere)),
      RC.el("div", { className: "card-actions" }, [
        RC.el("a", { className: "btn btn-primary", href: url }, "Réviser cette matière"),
        RC.el("a", { className: "btn", href: "quiz.html?m=" + encodeURIComponent(matiere.id) + "&q=tout" }, "Examen blanc"),
        matiere.fiche
          ? RC.el("a", { className: "btn", href: "formules.html?m=" + encodeURIComponent(matiere.id) }, "Fiche formules")
          : null,
        matiere.cours
          ? RC.el("a", { className: "btn", href: "cours.html?m=" + encodeURIComponent(matiere.id) }, "Fiche de cours")
          : null,
        matiere.notes
          ? RC.el("a", { className: "btn", href: "notes.html?m=" + encodeURIComponent(matiere.id) }, "Notes")
          : null
      ])
    ]);
  }

  document.addEventListener("DOMContentLoaded", function () {
    var container = RC.$("#matieres");
    if (!container) return;
    RC.clear(container);
    RC.catalogue.forEach(function (matiere) {
      container.appendChild(renderMatiere(matiere));
    });
  });
})();
