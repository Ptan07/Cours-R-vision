/**
 * Mini-moteur d'affichage de formules (sans bibliothèque externe).
 *
 * Notation :
 *   [a // b]  → fraction
 *   √{x}      → racine carrée, affichée √(x)
 *   _{x}      → indice
 *   ^{x}      → exposant
 * Tout le reste est affiché tel quel (en nœuds texte, donc sans risque d'injection).
 */
(function () {
  "use strict";

  var RC = window.RC;

  /** Renvoie l'index du caractère fermant qui correspond à `open` en position `start`. */
  function findClosing(text, start, open, close) {
    var depth = 0;
    for (var i = start; i < text.length; i++) {
      if (text[i] === open) depth++;
      else if (text[i] === close) {
        depth--;
        if (depth === 0) return i;
      }
    }
    return -1;
  }

  /** Coupe "num // den" au premier séparateur de niveau zéro. */
  function splitFraction(inner) {
    var depthBracket = 0;
    var depthBrace = 0;
    for (var i = 0; i < inner.length - 1; i++) {
      var c = inner[i];
      if (c === "[") depthBracket++;
      else if (c === "]") depthBracket--;
      else if (c === "{") depthBrace++;
      else if (c === "}") depthBrace--;
      else if (c === "/" && inner[i + 1] === "/" && !depthBracket && !depthBrace) {
        return [inner.slice(0, i).trim(), inner.slice(i + 2).trim()];
      }
    }
    return null;
  }

  function span(className, children) {
    return RC.el("span", { className: className }, children);
  }

  /** Analyse `text` et ajoute les nœuds correspondants dans `parent`. */
  function parseInto(parent, text) {
    var buffer = "";

    function flush() {
      if (buffer) parent.appendChild(document.createTextNode(buffer));
      buffer = "";
    }

    function group(start) {
      var end = text[start] === "{" ? findClosing(text, start, "{", "}") : -1;
      return end === -1 ? null : { content: text.slice(start + 1, end), end: end };
    }

    for (var i = 0; i < text.length; i++) {
      var c = text[i];

      if (c === "[") {
        var close = findClosing(text, i, "[", "]");
        var parts = close !== -1 ? splitFraction(text.slice(i + 1, close)) : null;
        if (parts) {
          flush();
          var num = span("math-num");
          var den = span("math-den");
          parseInto(num, parts[0]);
          parseInto(den, parts[1]);
          parent.appendChild(span("math-frac", [num, den]));
          i = close;
          continue;
        }
      }

      if ((c === "_" || c === "^" || c === "√") && text[i + 1] === "{") {
        var g = group(i + 1);
        if (g) {
          flush();
          var node;
          if (c === "√") {
            // Affiché √(x) : plus lisible qu'une barre, quelle que soit la police.
            node = span("math-sqrt", [span("math-root", "√"), "("]);
            parseInto(node, g.content);
            node.appendChild(document.createTextNode(")"));
          } else {
            node = RC.el(c === "_" ? "sub" : "sup", {});
            parseInto(node, g.content);
          }
          parent.appendChild(node);
          i = g.end;
          continue;
        }
      }

      buffer += c;
    }
    flush();
    return parent;
  }

  RC.math = {
    /** Crée un élément contenant la formule mise en forme. */
    render: function (text, className) {
      return parseInto(RC.el("span", { className: "math " + (className || "") }), text);
    }
  };
})();
