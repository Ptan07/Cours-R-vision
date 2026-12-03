/**
 * Rendu des blocs de contenu, commun à la fiche de cours (cours.html)
 * et aux notes de synthèse (notes.html).
 *
 * Un bloc : { type: "p" | "list" | "steps" | "table" | "code" | "retenir" | "attention" | "sequence", ... }
 * Dans les textes : **gras** et `code` (jamais de HTML brut).
 */
(function () {
  "use strict";

  var RC = window.RC;

  /** Transforme un texte en nœuds, avec **gras** et `code`. */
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

  function copyText(text, button) {
    var label = button.textContent;
    var done = function () {
      button.textContent = "Copié";
      setTimeout(function () { button.textContent = label; }, 1500);
    };
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, function () { button.textContent = "Échec"; });
    }
  }

  function callout(kind, title, body) {
    return RC.el("aside", { className: "callout callout-" + kind }, [
      RC.el("p", { className: "callout-title" }, title),
      body
    ]);
  }

  function bulletList(items) {
    return RC.el("ul", {}, items.map(function (item) { return RC.el("li", {}, [inline(item)]); }));
  }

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
      return callout("retenir", b.titre || "À retenir", bulletList(b.items));
    },

    attention: function (b) {
      return callout("attention", b.titre || "Attention", RC.el("p", {}, [inline(b.text)]));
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

  RC.blocks = {
    types: Object.keys(renderers),
    inline: inline,
    copyText: copyText,
    /** Renvoie le nœud d'un bloc, ou null si son type est inconnu. */
    render: function (block) {
      var render = renderers[block.type];
      return render ? render(block) : null;
    },
    /** Rend une liste de blocs dans un conteneur .cours-body. */
    renderAll: function (blocks) {
      return RC.el("div", { className: "cours-body" }, blocks.map(RC.blocks.render));
    }
  };
})();
