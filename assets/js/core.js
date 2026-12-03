/**
 * Révision cours — noyau commun à toutes les pages.
 * Définit l'espace de noms global RC (configuration, utilitaires,
 * stockage des scores et chargement des banques de questions).
 */
(function () {
  "use strict";

  var RC = (window.RC = window.RC || {});

  /* ---------- Configuration ---------- */

  RC.config = {
    siteName: "Révision cours",
    repoUrl: "https://github.com/Ptan07/Cours-R-vision",
    siteUrl: "https://ptan07.github.io/Cours-R-vision/",
    dataPath: "assets/data/",
    storagePrefix: "revision-cours:"
  };

  /**
   * Types de ressources, dans l'ordre d'affichage.
   * label : badge court · plural : titre de section · mix : bouton de mélange
   * phrase : forme utilisée dans une phrase (« pioche dans les cours, les TD… »)
   */
  RC.types = {
    cours: { label: "Cours", plural: "Cours", mix: "Mélanger tous les cours", phrase: "les cours" },
    td: { label: "TD", plural: "Travaux dirigés", mix: "Mélanger tous les TD", phrase: "les TD" },
    tp: { label: "TP", plural: "Travaux pratiques", mix: "Mélanger tous les TP", phrase: "les TP" },
    doc: { label: "Documents", plural: "Documents de référence", mix: "Mélanger tous les documents", phrase: "les documents de référence" },
    formules: { label: "Formules", plural: "Formules", mix: "Mélanger les QCM de formules", phrase: "les QCM de formules" }
  };

  /* ---------- Banques de questions ---------- */

  /** banks[matiereId][quizId] = tableau de questions */
  RC.banks = {};

  /**
   * Appelée par chaque fichier de données (assets/data/<matiere>/<quiz>.js).
   * Une question : { question, correct, wrong: [...], explanation }
   */
  RC.registerQuiz = function (matiereId, quizId, questions) {
    if (!RC.banks[matiereId]) RC.banks[matiereId] = {};
    RC.banks[matiereId][quizId] = questions;
  };

  /** fiches[matiereId] = { meres, pieges, familles, finder } (fiche des formules) */
  RC.fiches = {};

  RC.registerFiche = function (matiereId, fiche) {
    RC.fiches[matiereId] = fiche;
  };

  /** Charge la fiche des formules d'une matière (si elle en a une). */
  RC.loadFiche = function (matiere) {
    if (!matiere.fiche) return Promise.reject(new Error("Cette matière n'a pas encore de fiche de formules."));
    if (RC.fiches[matiere.id]) return Promise.resolve(RC.fiches[matiere.id]);
    return RC.loadScript(RC.config.dataPath + matiere.id + "/fiche-formules.js")
      .then(function () { return RC.fiches[matiere.id]; });
  };

  /** cours[matiereId] = { intro, sections } (fiche de cours expliquée) */
  RC.cours = {};

  RC.registerCours = function (matiereId, cours) {
    RC.cours[matiereId] = cours;
  };

  /** Charge la fiche de cours d'une matière (si elle en a une). */
  RC.loadCours = function (matiere) {
    if (!matiere.cours) return Promise.reject(new Error("Cette matière n'a pas encore de fiche de cours."));
    if (RC.cours[matiere.id]) return Promise.resolve(RC.cours[matiere.id]);
    return RC.loadScript(RC.config.dataPath + matiere.id + "/fiche-cours.js")
      .then(function () { return RC.cours[matiere.id]; });
  };

  /** notes[matiereId] = { intro, notes: [{ id, titre, source, resume, quiz, sections }] } */
  RC.notes = {};

  RC.registerNotes = function (matiereId, notes) {
    RC.notes[matiereId] = notes;
  };

  /** Charge les notes de synthèse d'une matière (liste vide si elle n'en a pas). */
  RC.loadNotes = function (matiere) {
    if (!matiere.notes) return Promise.resolve({ intro: "", notes: [] });
    if (RC.notes[matiere.id]) return Promise.resolve(RC.notes[matiere.id]);
    return RC.loadScript(RC.config.dataPath + matiere.id + "/notes.js")
      .then(function () { return RC.notes[matiere.id]; });
  };

  /** Types de QCM présents dans une matière, dans l'ordre d'affichage. */
  RC.matiereTypes = function (matiere) {
    return Object.keys(RC.types).filter(function (type) {
      return matiere.quizzes.some(function (q) { return q.type === type; });
    });
  };

  /** Nombre total de formules d'une fiche. */
  RC.countFormules = function (fiche) {
    return fiche.familles.reduce(function (sum, f) { return sum + f.formules.length; }, 0);
  };

  RC.findMatiere = function (id) {
    return (RC.catalogue || []).filter(function (m) { return m.id === id; })[0] || null;
  };

  RC.findQuiz = function (matiere, quizId) {
    return matiere.quizzes.filter(function (q) { return q.id === quizId; })[0] || null;
  };

  /** Charge un script classique (fonctionne aussi en ouvrant le site en local, file://). */
  RC.loadScript = function (src) {
    return new Promise(function (resolve, reject) {
      var script = document.createElement("script");
      script.src = src;
      script.onload = resolve;
      script.onerror = function () { reject(new Error("Impossible de charger " + src)); };
      document.head.appendChild(script);
    });
  };

  /** Charge toutes les banques de questions d'une matière. */
  RC.loadMatiere = function (matiere) {
    var pending = matiere.quizzes
      .filter(function (quiz) { return !(RC.banks[matiere.id] && RC.banks[matiere.id][quiz.id]); })
      .map(function (quiz) {
        return RC.loadScript(RC.config.dataPath + matiere.id + "/" + quiz.id + ".js");
      });
    return Promise.all(pending).then(function () { return RC.banks[matiere.id] || {}; });
  };

  /** Nombre de questions d'un quiz (0 si non chargé). */
  RC.countQuestions = function (matiereId, quizId) {
    var bank = RC.banks[matiereId] && RC.banks[matiereId][quizId];
    return bank ? bank.length : 0;
  };

  /* ---------- Meilleurs scores (localStorage) ---------- */

  RC.storage = {
    key: function (matiereId, quizKey) {
      return RC.config.storagePrefix + "best:" + matiereId + ":" + quizKey;
    },
    getBest: function (matiereId, quizKey) {
      try {
        var raw = window.localStorage.getItem(this.key(matiereId, quizKey));
        return raw ? JSON.parse(raw) : null;
      } catch (e) {
        return null;
      }
    },
    /** Enregistre le score s'il bat le précédent. Renvoie true si c'est un record. */
    saveIfBest: function (matiereId, quizKey, score, total) {
      var pct = total ? Math.round((score / total) * 100) : 0;
      var previous = this.getBest(matiereId, quizKey);
      if (previous && previous.pct >= pct) return false;
      try {
        window.localStorage.setItem(
          this.key(matiereId, quizKey),
          JSON.stringify({ score: score, total: total, pct: pct, date: new Date().toISOString() })
        );
      } catch (e) {
        return false;
      }
      return true;
    }
  };

  /* ---------- Utilitaires DOM ---------- */

  RC.$ = function (selector, root) {
    return (root || document).querySelector(selector);
  };

  /**
   * Crée un élément : RC.el("a", { href: "#", className: "btn" }, ["Texte", autreElement])
   * Le texte passe toujours par des nœuds texte (pas d'injection HTML).
   */
  RC.el = function (tag, attrs, children) {
    var node = document.createElement(tag);
    Object.keys(attrs || {}).forEach(function (name) {
      var value = attrs[name];
      if (value === null || value === undefined || value === false) return;
      if (name === "className") node.className = value;
      else if (name === "dataset") Object.keys(value).forEach(function (k) { node.dataset[k] = value[k]; });
      else if (name.indexOf("on") === 0) node.addEventListener(name.slice(2), value);
      else node.setAttribute(name, value === true ? "" : value);
    });
    [].concat(children || []).forEach(function (child) {
      if (child === null || child === undefined || child === false) return;
      node.appendChild(typeof child === "string" || typeof child === "number" ? document.createTextNode(String(child)) : child);
    });
    return node;
  };

  RC.clear = function (node) {
    while (node.firstChild) node.removeChild(node.firstChild);
    return node;
  };

  RC.param = function (name) {
    return new URLSearchParams(window.location.search).get(name);
  };

  /** Mélange de Fisher-Yates (renvoie une copie). */
  RC.shuffle = function (list) {
    var copy = list.slice();
    for (var i = copy.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  };

  RC.plural = function (n, singular, plural) {
    return n + " " + (n > 1 ? plural || singular + "s" : singular);
  };

  /** Niveau de couleur d'un pourcentage : "good", "mid" ou "bad". */
  RC.level = function (pct) {
    return pct >= 80 ? "good" : pct >= 40 ? "mid" : "bad";
  };

  RC.formatDate = function (iso) {
    try {
      return new Date(iso).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" });
    } catch (e) {
      return "";
    }
  };

  /** Remplit les liens communs (GitHub, site) et branche le bouton de thème. */
  RC.initLayout = function () {
    document.querySelectorAll("[data-link='repo']").forEach(function (a) { a.href = RC.config.repoUrl; });
    document.querySelectorAll("[data-link='site']").forEach(function (a) { a.href = RC.config.siteUrl; });
    document.querySelectorAll("[data-text='site-url']").forEach(function (n) { n.textContent = RC.config.siteUrl; });
    document.querySelectorAll("[data-text='repo-url']").forEach(function (n) { n.textContent = RC.config.repoUrl; });
    var year = RC.$("[data-text='year']");
    if (year) year.textContent = String(new Date().getFullYear());
    document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
      button.addEventListener("click", function () { RC.theme.toggle(); });
    });
    RC.theme.refreshButtons();
  };

  /* ---------- Thème clair / sombre ---------- */

  RC.theme = {
    key: RC.config.storagePrefix + "theme",
    current: function () {
      return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
    },
    set: function (theme) {
      if (theme === "light") document.documentElement.setAttribute("data-theme", "light");
      else document.documentElement.removeAttribute("data-theme");
      try { window.localStorage.setItem(this.key, theme); } catch (e) { /* ignoré */ }
      this.refreshButtons();
    },
    toggle: function () {
      this.set(this.current() === "light" ? "dark" : "light");
    },
    refreshButtons: function () {
      var isLight = this.current() === "light";
      document.querySelectorAll("[data-theme-toggle]").forEach(function (button) {
        button.textContent = isLight ? "☾ Sombre" : "☀ Clair";
        button.setAttribute("aria-label", isLight ? "Passer au thème sombre" : "Passer au thème clair");
      });
    }
  };

  /** Marque dans le menu la matière en cours de consultation. */
  RC.markNav = function (matiereId) {
    document.querySelectorAll("[data-nav]").forEach(function (link) {
      if (link.dataset.nav === matiereId) link.setAttribute("aria-current", "page");
      else link.removeAttribute("aria-current");
    });
  };

  /** Affiche un message d'erreur lisible dans un conteneur. */
  RC.showError = function (container, message) {
    RC.clear(container).appendChild(
      RC.el("div", { className: "notice notice-error", role: "alert" }, [
        RC.el("strong", {}, "Oups. "),
        message + " ",
        RC.el("a", { href: "index.html" }, "Retour à l'accueil")
      ])
    );
  };

  document.addEventListener("DOMContentLoaded", RC.initLayout);
})();
