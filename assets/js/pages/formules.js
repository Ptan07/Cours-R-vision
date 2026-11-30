/**
 * Page « Fiche des formules ».
 * URL : formules.html?m=<id-matiere>
 *
 * Fonctions : affichage des formules par famille, recherche,
 * outil « Quelle formule ? », mode entraînement (formules cachées), impression.
 */
(function () {
  "use strict";

  var RC = window.RC;
  var fiche = null;
  var cardsById = {};   // id de formule → élément <article>
  var formulaById = {}; // id de formule → données

  function cardId(id) {
    return "f-" + id;
  }

  /* ---------- Cartes de formules ---------- */

  function renderCard(f, famille) {
    var secret = RC.el("div", { className: "formula-secret" }, [
      RC.el("div", { className: "formula-box" }, [
        RC.math.render(f.formule, "math-main"),
        (f.variantes || []).length
          ? RC.el("div", { className: "formula-variants" }, f.variantes.map(function (v) { return RC.math.render(v); }))
          : null
      ]),
      RC.el("dl", { className: "formula-vars" }, (f.lettres || []).reduce(function (list, pair) {
        list.push(RC.el("dt", {}, [RC.math.render(pair[0])]));
        list.push(RC.el("dd", {}, pair[1]));
        return list;
      }, [])),
      RC.el("p", { className: "formula-tip" }, [RC.el("strong", {}, "Pour la retenir : "), f.retenir]),
      RC.el("p", { className: "formula-example" }, [RC.el("strong", {}, "Exemple : "), f.exemple])
    ]);

    var card = RC.el("article", {
      className: "formula-card",
      id: cardId(f.id),
      dataset: { search: normalize([f.nom, f.formule, (f.variantes || []).join(" "), f.quand, f.retenir, f.source, famille.titre].join(" ")) }
    }, [
      RC.el("header", { className: "formula-head" }, [
        RC.el("h3", {}, f.nom),
        RC.el("span", { className: "formula-source" }, f.source)
      ]),
      RC.el("p", { className: "formula-when" }, [RC.el("strong", {}, "Quand l'utiliser : "), f.quand]),
      RC.el("button", {
        type: "button",
        className: "btn btn-small reveal-btn",
        onclick: function () { reveal(card); }
      }, "Voir la formule"),
      secret
    ]);
    cardsById[f.id] = card;
    formulaById[f.id] = f;
    return card;
  }

  function renderFamilles() {
    var container = RC.clear(RC.$("#familles"));
    var toc = RC.$("#fiche-toc");
    fiche.familles.forEach(function (famille) {
      container.appendChild(RC.el("section", { className: "section famille", id: "famille-" + famille.id }, [
        RC.el("h2", {}, famille.titre),
        RC.el("p", { className: "famille-intro" }, famille.intro),
        RC.el("div", { className: "formula-grid" }, famille.formules.map(function (f) { return renderCard(f, famille); }))
      ]));
      toc.appendChild(RC.el("li", {}, [
        RC.el("a", { href: "#famille-" + famille.id }, famille.titre + " (" + famille.formules.length + ")")
      ]));
    });
  }

  /* ---------- Formules mères et pièges ---------- */

  function renderMemo() {
    var meres = RC.clear(RC.$("#meres"));
    fiche.meres.forEach(function (m, i) {
      meres.appendChild(RC.el("div", { className: "mere" }, [
        RC.el("span", { className: "mere-num", "aria-hidden": "true" }, String(i + 1)),
        RC.el("div", {}, [
          RC.math.render(m.formule, "math-main"),
          RC.el("p", {}, m.texte)
        ])
      ]));
    });
    var pieges = RC.clear(RC.$("#pieges"));
    fiche.pieges.forEach(function (p) { pieges.appendChild(RC.el("li", {}, p)); });
  }

  /* ---------- Outil « Quelle formule ? » ---------- */

  function renderFinder() {
    var select = RC.$("#finder-select");
    RC.clear(select).appendChild(RC.el("option", { value: "" }, "Choisis ce que tu cherches"));
    fiche.finder.forEach(function (item, i) {
      select.appendChild(RC.el("option", { value: String(i) }, item.cherche));
    });
    select.addEventListener("change", function () { showFinderResults(select.value); });
  }

  function showFinderResults(value) {
    var list = RC.clear(RC.$("#finder-results"));
    if (value === "") return;
    fiche.finder[parseInt(value, 10)].cas.forEach(function (c) {
      var f = formulaById[c.f];
      if (!f) return;
      list.appendChild(RC.el("li", {}, [
        RC.el("a", {
          className: "finder-item",
          href: "#" + cardId(c.f),
          onclick: function (event) { event.preventDefault(); goToFormula(c.f); }
        }, [
          RC.el("span", { className: "finder-if" }, c.si),
          RC.el("span", { className: "finder-arrow", "aria-hidden": "true" }, "→"),
          RC.el("span", { className: "finder-target" }, [
            RC.el("strong", {}, f.nom),
            RC.math.render(f.formule)
          ])
        ])
      ]));
    });
  }

  /** Amène l'utilisateur à une carte et la met en évidence. */
  function goToFormula(id) {
    var card = cardsById[id];
    if (!card) return;
    var search = RC.$("#formula-search");
    if (search.value) {
      search.value = "";
      applySearch();
    }
    card.scrollIntoView({ behavior: "smooth", block: "start" });
    card.classList.remove("is-highlighted");
    void card.offsetWidth; // relance l'animation
    card.classList.add("is-highlighted");
    if (window.history.replaceState) window.history.replaceState(null, "", "#" + cardId(id));
  }

  /* ---------- Recherche ---------- */

  function normalize(text) {
    return String(text).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }

  function applySearch() {
    var query = normalize(RC.$("#formula-search").value.trim());
    var words = query.split(/\s+/).filter(Boolean);
    var visible = 0;
    document.querySelectorAll(".famille").forEach(function (section) {
      var shown = 0;
      section.querySelectorAll(".formula-card").forEach(function (card) {
        var match = words.every(function (w) { return card.dataset.search.indexOf(w) !== -1; });
        card.hidden = !match;
        if (match) shown++;
      });
      section.hidden = shown === 0;
      visible += shown;
    });
    RC.$("#no-result").hidden = visible !== 0;
    updateStatus(words.length ? RC.plural(visible, "formule trouvée", "formules trouvées") : "");
  }

  /* ---------- Mode entraînement ---------- */

  function reveal(card) {
    card.classList.add("is-revealed");
    updateStatus();
  }

  function setHideMode(on) {
    document.body.classList.toggle("hide-mode", on);
    document.querySelectorAll(".formula-card").forEach(function (card) { card.classList.remove("is-revealed"); });
    RC.$("#reveal-all").hidden = !on;
    updateStatus();
  }

  function updateStatus(message) {
    var status = RC.$("#toolbar-status");
    if (message) {
      status.textContent = message;
      return;
    }
    if (document.body.classList.contains("hide-mode")) {
      var total = Object.keys(cardsById).length;
      var seen = document.querySelectorAll(".formula-card.is-revealed").length;
      status.textContent = "Mode entraînement : " + seen + " / " + total + " formules révélées. Essaie de les écrire de tête avant de cliquer.";
    } else {
      status.textContent = "";
    }
  }

  /* ---------- Initialisation ---------- */

  function bindToolbar(matiere) {
    RC.$("#formula-search").addEventListener("input", applySearch);
    RC.$("#hide-mode").addEventListener("change", function (e) { setHideMode(e.target.checked); });
    RC.$("#reveal-all").addEventListener("click", function () {
      document.querySelectorAll(".formula-card").forEach(function (card) { card.classList.add("is-revealed"); });
      updateStatus();
    });
    RC.$("#print-btn").addEventListener("click", function () { window.print(); });
    RC.$("#qcm-link").href = "quiz.html?m=" + encodeURIComponent(matiere.id) + "&q=qcm-formules";
  }

  document.addEventListener("DOMContentLoaded", function () {
    var container = RC.$("#familles");
    var matiere = RC.findMatiere(RC.param("m") || (RC.catalogue[0] && RC.catalogue[0].id));
    if (!matiere) {
      RC.showError(container, "Cette matière n'existe pas.");
      return;
    }

    RC.markNav("formules");
    var crumb = RC.$("#crumb-matiere");
    crumb.textContent = matiere.titre;
    crumb.href = "matiere.html?m=" + encodeURIComponent(matiere.id);
    RC.$("#fiche-code").textContent = matiere.titre + " · " + matiere.code;

    RC.loadFiche(matiere)
      .then(function (data) {
        fiche = data;
        document.title = "Formules · " + matiere.titre + " · " + RC.config.siteName;
        RC.$("#fiche-titre").textContent = "Fiche des formules (" + RC.countFormules(fiche) + ")";
        renderFamilles();
        renderMemo();
        renderFinder();
        bindToolbar(matiere);
        // Lien direct vers une formule (#f-lambda par exemple)
        var hash = window.location.hash.replace("#f-", "");
        if (hash && cardsById[hash]) setTimeout(function () { goToFormula(hash); }, 50);
      })
      .catch(function (err) { RC.showError(container, err.message); });
  });
})();
