/**
 * Page « Notes » : notes de synthèse des documents et bloc-notes personnel.
 * URL : notes.html?m=<id-matiere>&n=<id-note>   (n=perso → bloc-notes)
 *
 * Les notes sont décrites dans assets/data/<matiere>/notes.js (RC.registerNotes)
 * et rendues avec les mêmes blocs que la fiche de cours (RC.blocks).
 * Le bloc-notes est enregistré dans le navigateur (localStorage), par matière.
 */
(function () {
  "use strict";

  var RC = window.RC;
  var PERSO = "perso";
  var matiere = null;

  function notesUrl(matiereId, noteId) {
    var url = "notes.html?m=" + encodeURIComponent(matiereId);
    return noteId ? url + "&n=" + encodeURIComponent(noteId) : url;
  }

  /* ---------- Bloc-notes : stockage ---------- */

  var notepad = {
    key: function (matiereId) {
      return RC.config.storagePrefix + "notepad:" + matiereId;
    },
    /** Renvoie { text, date } ou null. */
    load: function (matiereId) {
      try {
        var raw = window.localStorage.getItem(this.key(matiereId));
        return raw ? JSON.parse(raw) : null;
      } catch (e) {
        return null;
      }
    },
    /** Enregistre le texte. Renvoie la date d'enregistrement, ou null en cas d'échec. */
    save: function (matiereId, text) {
      var date = new Date().toISOString();
      try {
        if (text) window.localStorage.setItem(this.key(matiereId), JSON.stringify({ text: text, date: date }));
        else window.localStorage.removeItem(this.key(matiereId));
        return date;
      } catch (e) {
        return null;
      }
    }
  };

  function countWords(text) {
    var words = text.trim().match(/\S+/g);
    return words ? words.length : 0;
  }

  function formatTime(iso) {
    try {
      return new Date(iso).toLocaleTimeString("fr-FR", { hour: "2-digit", minute: "2-digit" });
    } catch (e) {
      return "";
    }
  }

  function download(filename, text) {
    var blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    var url = URL.createObjectURL(blob);
    var link = RC.el("a", { href: url, download: filename });
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
  }

  /* ---------- Bloc-notes : affichage ---------- */

  function renderNotepad(container, fromNote) {
    var saved = notepad.load(matiere.id);
    var status = RC.el("span", { className: "notepad-status", role: "status" });
    var count = RC.el("span", { className: "notepad-count" });
    var timer = null;

    var textarea = RC.el("textarea", {
      id: "notepad-text",
      className: "notepad-text",
      rows: "22",
      spellcheck: "true",
      "aria-label": "Mon bloc-notes",
      placeholder: "Écris ici tout ce que tu veux retenir. Par exemple :\n\n" +
        "## Ce que je confonds encore\n- PEAP (certificat serveur) et EAP-TLS (certificat des deux côtés)\n\n" +
        "## Mes erreurs au QCM\n- …\n\n" +
        "Tout est enregistré automatiquement dans ce navigateur."
    });
    textarea.value = saved ? saved.text : "";

    function refreshCount() {
      var n = countWords(textarea.value);
      count.textContent = RC.plural(n, "mot");
    }

    function showSaved(date) {
      status.textContent = date ? "Enregistré à " + formatTime(date) : "Non enregistré : ton navigateur bloque le stockage. Télécharge tes notes.";
      status.classList.toggle("is-error", !date);
    }

    function saveNow() {
      clearTimeout(timer);
      timer = null;
      showSaved(notepad.save(matiere.id, textarea.value));
    }

    textarea.addEventListener("input", function () {
      refreshCount();
      status.textContent = "Modification…";
      status.classList.remove("is-error");
      clearTimeout(timer);
      timer = setTimeout(saveNow, 400);
    });
    // Ne rien perdre si on quitte la page juste après avoir tapé
    window.addEventListener("pagehide", function () { if (timer) saveNow(); });
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden" && timer) saveNow();
    });

    var downloadBtn = RC.el("button", {
      type: "button",
      className: "btn btn-small",
      onclick: function () {
        download("notes-" + matiere.id + ".txt", textarea.value);
      }
    }, "Télécharger (.txt)");

    var copyBtn = RC.el("button", {
      type: "button",
      className: "btn btn-small",
      onclick: function () { RC.blocks.copyText(textarea.value, copyBtn); }
    }, "Copier");

    // Effacement en deux clics, sans boîte de dialogue
    var confirmTimer = null;
    var clearBtn = RC.el("button", {
      type: "button",
      className: "btn btn-small",
      onclick: function () {
        if (!clearBtn.classList.contains("btn-danger")) {
          clearBtn.classList.add("btn-danger");
          clearBtn.textContent = "Confirmer l'effacement";
          confirmTimer = setTimeout(function () {
            clearBtn.classList.remove("btn-danger");
            clearBtn.textContent = "Tout effacer";
          }, 4000);
          return;
        }
        clearTimeout(confirmTimer);
        clearBtn.classList.remove("btn-danger");
        clearBtn.textContent = "Tout effacer";
        textarea.value = "";
        refreshCount();
        saveNow();
        textarea.focus();
      }
    }, "Tout effacer");

    // Arrivée depuis une note : on ajoute son titre une seule fois, puis on écrit dessous
    if (fromNote) {
      var heading = "## " + fromNote.titre;
      if (textarea.value.indexOf(heading) === -1) {
        textarea.value = (textarea.value ? textarea.value.replace(/\s*$/, "") + "\n\n" : "") + heading + "\n- ";
        saveNow();
      }
      if (window.history.replaceState) window.history.replaceState(null, "", notesUrl(matiere.id, PERSO));
    }

    container.appendChild(RC.el("article", { className: "notepad" }, [
      RC.el("header", { className: "note-head" }, [
        RC.el("p", { className: "card-kicker" }, "Bloc-notes personnel"),
        RC.el("h2", { className: "note-title" }, "Mon bloc-notes · " + matiere.titre),
        RC.el("p", { className: "note-resume" }, "Tes notes à toi : ce que tu confonds, tes erreurs au QCM, tes moyens mnémotechniques. " +
          "Elles sont enregistrées automatiquement dans ce navigateur (rien n'est envoyé sur Internet). " +
          "Télécharge-les de temps en temps pour les garder ailleurs.")
      ]),
      RC.el("div", { className: "notepad-bar" }, [
        RC.el("p", { className: "notepad-info" }, [count, status]),
        RC.el("div", { className: "notepad-actions" }, [downloadBtn, copyBtn, clearBtn])
      ]),
      textarea
    ]));

    refreshCount();
    var last = notepad.load(matiere.id);
    if (last) status.textContent = "Enregistré le " + RC.formatDate(last.date) + " à " + formatTime(last.date);
    if (fromNote) {
      textarea.focus();
      textarea.setSelectionRange(textarea.value.length, textarea.value.length);
    }
  }

  /* ---------- Notes de synthèse ---------- */

  function renderNote(container, data, note) {
    var quiz = note.quiz ? RC.findQuiz(matiere, note.quiz) : null;
    var index = data.notes.indexOf(note);
    var prev = data.notes[index - 1];
    var next = data.notes[index + 1];

    container.appendChild(RC.el("header", { className: "note-head" }, [
      RC.el("p", { className: "card-kicker" }, note.source),
      RC.el("h2", { className: "note-title" }, note.titre),
      note.resume ? RC.el("p", { className: "note-resume" }, note.resume) : null,
      RC.el("div", { className: "card-actions print-hide" }, [
        quiz
          ? RC.el("a", {
              className: "btn btn-primary",
              href: "quiz.html?m=" + encodeURIComponent(matiere.id) + "&q=" + encodeURIComponent(quiz.id)
            }, "Faire le QCM (" + RC.plural(RC.countQuestions(matiere.id, quiz.id), "question") + ")")
          : RC.el("a", {
              className: "btn btn-primary",
              href: "quiz.html?m=" + encodeURIComponent(matiere.id) + "&q=tout&types=doc"
            }, "QCM de tous les documents"),
        RC.el("a", { className: "btn", href: notesUrl(matiere.id, PERSO) + "&from=" + encodeURIComponent(note.id) },
          "Écrire dans mon bloc-notes"),
        RC.el("button", { type: "button", className: "btn", onclick: function () { window.print(); } }, "Imprimer")
      ])
    ]));

    note.sections.forEach(function (section) {
      container.appendChild(RC.el("section", { className: "section cours-section", id: "s-" + section.id }, [
        RC.el("h2", {}, section.titre),
        RC.blocks.renderAll(section.blocs)
      ]));
    });

    container.appendChild(RC.el("nav", { className: "note-pager print-hide", "aria-label": "Note précédente et suivante" }, [
      prev ? RC.el("a", { className: "btn", href: notesUrl(matiere.id, prev.id), rel: "prev" }, "← " + prev.titre) : RC.el("span"),
      next
        ? RC.el("a", { className: "btn", href: notesUrl(matiere.id, next.id), rel: "next" }, next.titre + " →")
        : RC.el("a", { className: "btn", href: notesUrl(matiere.id, PERSO) }, "Mon bloc-notes →")
    ]));
  }

  /* ---------- Navigation : matières, liste des notes, sommaire ---------- */

  function renderMatiereTabs() {
    var tabs = RC.clear(RC.$("#matiere-tabs"));
    RC.catalogue.forEach(function (m) {
      tabs.appendChild(RC.el("a", {
        className: "matiere-tab",
        href: notesUrl(m.id),
        "aria-current": m.id === matiere.id ? "page" : null
      }, m.titre));
    });
  }

  function renderList(data, currentId) {
    var list = RC.clear(RC.$("#notes-list"));
    var items = data.notes.map(function (note) {
      return { id: note.id, titre: note.titre, detail: note.source };
    });
    items.push({ id: PERSO, titre: "✎ Mon bloc-notes", detail: "Tes notes personnelles" });
    items.forEach(function (item) {
      list.appendChild(RC.el("li", {}, [
        RC.el("a", {
          href: notesUrl(matiere.id, item.id),
          "aria-current": item.id === currentId ? "page" : null
        }, [
          RC.el("span", { className: "note-list-title" }, item.titre),
          RC.el("span", { className: "note-list-detail" }, item.detail)
        ])
      ]));
    });
  }

  function renderToc(note) {
    var box = RC.$("#toc-box");
    var toc = RC.clear(RC.$("#notes-toc"));
    box.hidden = !note;
    if (!note) return;
    note.sections.forEach(function (section, i) {
      toc.appendChild(RC.el("li", {}, [
        RC.el("a", { href: "#s-" + section.id, dataset: { section: section.id } }, (i + 1) + ". " + section.titre)
      ]));
    });
  }

  /** Surligne dans le sommaire la partie en cours de lecture. */
  function watchSections() {
    if (!("IntersectionObserver" in window)) return;
    var links = {};
    document.querySelectorAll("#notes-toc a").forEach(function (a) { links[a.dataset.section] = a; });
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

  function render(data) {
    var container = RC.clear(RC.$("#notes-content"));
    var requested = RC.param("n");
    var note = data.notes.filter(function (n) { return n.id === requested; })[0] || null;
    var isPerso = requested === PERSO || (!note && !data.notes.length);
    if (!note && !isPerso) note = data.notes[0];

    RC.$("#notes-lead").textContent = data.notes.length
      ? data.intro
      : "Pas encore de note de synthèse pour cette matière, mais ton bloc-notes personnel est là.";

    if (isPerso) {
      var from = data.notes.filter(function (n) { return n.id === RC.param("from"); })[0] || null;
      document.title = "Mon bloc-notes · " + matiere.titre + " · " + RC.config.siteName;
      renderNotepad(container, from);
      renderList(data, PERSO);
      renderToc(null);
      return;
    }

    document.title = note.titre + " · Notes · " + RC.config.siteName;
    renderNote(container, data, note);
    renderList(data, note.id);
    renderToc(note);
    watchSections();
    var hash = window.location.hash;
    if (hash) {
      var target = document.getElementById(hash.slice(1));
      if (target) target.scrollIntoView();
    }
  }

  document.addEventListener("DOMContentLoaded", function () {
    var container = RC.$("#notes-content");
    matiere = RC.findMatiere(RC.param("m") || "wifi-avance");
    if (!matiere) {
      RC.showError(container, "Cette matière n'existe pas.");
      return;
    }

    RC.markNav("notes");
    var crumb = RC.$("#crumb-matiere");
    crumb.textContent = matiere.titre;
    crumb.href = "matiere.html?m=" + encodeURIComponent(matiere.id);
    RC.$("#notes-code").textContent = matiere.titre + " · " + matiere.code;
    RC.$("#notes-titre").textContent = "Notes · " + matiere.titre;
    renderMatiereTabs();

    // Les QCM sont chargés pour afficher le nombre de questions sur les boutons
    Promise.all([RC.loadNotes(matiere), RC.loadMatiere(matiere)])
      .then(function (results) { render(results[0]); })
      .catch(function (err) { RC.showError(container, err.message); });
  });
})();
