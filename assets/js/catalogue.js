/**
 * Catalogue des matières et des QCM.
 * Pour ajouter une matière : ajouter un objet ici, puis un dossier
 * assets/data/<id>/ contenant un fichier <quiz>.js par QCM.
 * Avec `fiche: true`, la matière a aussi une fiche de formules
 * (assets/data/<id>/fiche-formules.js, affichée par formules.html).
 */
(function () {
  "use strict";

  window.RC.catalogue = [
    {
      id: "reseaux-acces",
      titre: "Réseaux d'accès",
      code: "R&T · Semestre 3",
      description: "Fibre optique, boucle locale, FTTH et GPON, liaisons radio, antennes, ToIP et téléphonie mobile.",
      fiche: true,
      quizzes: [
        {
          id: "cours-fibre",
          type: "cours",
          titre: "Cours 1 · Fibre optique, boucle locale et FTTH",
          description: "Réfraction, dispersion, pertes, connecteurs, SFP, réflectomètre, NRO/OLT/ONT, architectures FTTH, trame GPON, T-Cont."
        },
        {
          id: "cours-radio",
          type: "cours",
          titre: "Cours 2 · Transmissions radio et antennes",
          description: "Fréquences, gain, dBi, surface effective, bilan de liaison, faisceaux hertziens, Fresnel, satellites."
        },
        {
          id: "cours-mobile",
          type: "cours",
          titre: "Cours 2 · Téléphonie et réseaux mobiles",
          description: "Mode circuit, SIP, 1G à 5G, architecture cellulaire, identifiants, sécurité, canaux, bearers, handover, GTP."
        },
        {
          id: "td1-fibre",
          type: "td",
          titre: "TD 1 · Fibres optiques et boucle locale",
          description: "Rayleigh, calculs en dB, bilan de liaison, lecture de traces OTDR, APC, architectures, coupleurs, trames GPON."
        },
        {
          id: "td2-hertzien",
          type: "td",
          titre: "TD 2 · Liaisons hertziennes",
          description: "Longueurs d'onde, puissance surfacique, gain d'une parabole, météo, PIRE, diagramme d'antenne, satellite."
        },
        {
          id: "td3-mobile",
          type: "td",
          titre: "TD 3 · Téléphonie mobile",
          description: "Codec G.711, débit RTP, accès aléatoire, authentification, Attach/Detach, Timing Advance, paging, tunnel GTP."
        },
        {
          id: "tp1-attenuation",
          type: "tp",
          titre: "TP 1 · Mesures d'atténuation sur fibre",
          description: "Mesure par insertion, splitters, réflectomètre, résolution, fibre amorce, interprétation des défauts."
        },
        {
          id: "tp2-toip",
          type: "tp",
          titre: "TP 2 · ToIP, SIP et RTP",
          description: "UA, registrar, proxy, méthodes SIP, authentification digest MD5, SDP, RTP sur UDP, débits."
        },
        {
          id: "tp3-gpon",
          type: "tp",
          titre: "TP 3 · FTTH GPON",
          description: "Configuration OLT et box, enregistrement par SN, puissances optiques, profils DBA, T-Cont, ports GEM."
        },
        {
          id: "tp4-antennes",
          type: "tp",
          titre: "TP 4 · Antennes",
          description: "Dipôle, Yagi, parabole, patch, diagrammes de rayonnement, coupleur directif, TOS et ROS."
        },
        {
          id: "tp5-mobile",
          type: "tp",
          titre: "TP 5 · Téléphonie 3G et 4G",
          description: "IMEI, RSRP/RSRQ, PCI, LAI, codes 3G, messages d'appel, mise à jour de localisation, contexte PDP, TA."
        },
        {
          id: "qcm-formules",
          type: "formules",
          titre: "Quelle formule utiliser ?",
          description: "On te décrit une situation d'exercice : à toi de choisir la bonne formule. Pour s'entraîner avec la fiche des formules."
        }
      ]
    }
  ];
})();
