/**
 * Catalogue des matières et des QCM.
 * Pour ajouter une matière : ajouter un objet ici, puis un dossier
 * assets/data/<id>/ contenant un fichier <quiz>.js par QCM.
 * Avec `fiche: true`, la matière a aussi une fiche de formules
 * (assets/data/<id>/fiche-formules.js, affichée par formules.html).
 * Avec `cours: true`, elle a une fiche de cours expliquée
 * (assets/data/<id>/fiche-cours.js, affichée par cours.html).
 * Avec `notes: true`, elle a des notes de synthèse de documents
 * (assets/data/<id>/notes.js, affichées par notes.html). Le bloc-notes
 * personnel de notes.html existe pour toutes les matières.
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
    },
    {
      id: "wifi-avance",
      titre: "Wi-Fi avancé",
      code: "R&T · Wi-Fi d'entreprise",
      description: "802.1X, EAP et RADIUS, serveur NPS, VLAN dynamiques avec UniFi, option DHCP 43, isolation avec iptables, pont Wi-Fi entre deux sites, recommandations ANSSI et Wi-Fi 6.",
      cours: true,
      notes: true,
      quizzes: [
        {
          id: "cours-8021x",
          type: "cours",
          titre: "Ressource · 802.1X, EAP et RADIUS",
          description: "Contrôle d'accès par port, supplicant, NAS, EAP et EAPOL, RADIUS (ports, messages, secret), PEAP, WPA2 Entreprise, attributs VLAN."
        },
        {
          id: "cours-nps",
          type: "cours",
          titre: "Ressource · NPS, certificats et diagnostic",
          description: "Rôles Windows Server, autorité de certification, clients RADIUS, stratégies réseau, événements 6272 et 6273, tcpdump."
        },
        {
          id: "tp-nac",
          type: "tp",
          titre: "TP · 802.1X NAC avec UniFi et NPS",
          description: "VLAN et trunks, routeur Linux, réinitialisation et adoption de l'AP, option 43, profil RADIUS, VLAN dynamiques, iptables, démonstration."
        },
        {
          id: "tp-bridge",
          type: "tp",
          titre: "TP · Pont Wi-Fi entre deux sites",
          description: "Mode pont, point d'accès PtP et station, plan d'adressage, trunk à travers le pont, débits couche 1 et 4, SNR, Airview, iperf3."
        },
        {
          id: "anssi-wifi",
          type: "doc",
          titre: "ANSSI · Sécuriser un réseau Wi-Fi (2013 et 2026)",
          description: "Risques du Wi-Fi, WEP, WPA, WPA2, WPA3, PMF, mode mixte, PSK, WPS, EAP, bonnes pratiques terminaux, bornes, architecture et administration."
        },
        {
          id: "anssi-8021x",
          type: "doc",
          titre: "ANSSI · Guide de déploiement 802.1X (2018)",
          description: "Vocabulaire, 4 étapes de connexion, méthodes EAP, recommandations R1 à R27, secret partagé, RadSec, VLAN statique ou dynamique, limites, MACsec, cas d'usage."
        },
        {
          id: "cisco-wifi6",
          type: "doc",
          titre: "Cisco · Wi-Fi 6 (802.11ax)",
          description: "OFDMA et RU, MU-MIMO montant, trigger frames, 1024-QAM, symboles et intervalles de garde, BSS Coloring, TWT, portée, débits, comparaison avec le 802.11ac."
        }
      ]
    }
  ];
})();
