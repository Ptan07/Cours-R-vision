/**
 * Applique le thème choisi (sombre par défaut, clair si demandé) avant
 * l'affichage de la page, pour éviter un flash blanc au chargement.
 * Chargé dans le <head>, avant le reste.
 */
(function () {
  "use strict";
  try {
    if (window.localStorage.getItem("revision-cours:theme") === "light") {
      document.documentElement.setAttribute("data-theme", "light");
    }
  } catch (e) {
    /* localStorage indisponible : on garde le thème sombre */
  }
})();
