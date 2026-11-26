/* TP 5 : téléphonie 3G et 4G (smartphone, G-NetTrack, Nemo Outdoor) */
RC.registerQuiz("reseaux-acces", "tp5-mobile", [
  {
    question: "Quel code taper pour afficher l'IMEI d'un téléphone ?",
    correct: "*#06#",
    wrong: ["*#*#4636#*#*", "#31#", "*123#"],
    explanation: "Le téléphone a un IMEI par emplacement de carte SIM."
  },
  {
    question: "Entre quelles valeurs se situe le RSRP (puissance reçue) en 4G ?",
    correct: "De −44 dBm (très fort) à −140 dBm (très faible)",
    wrong: ["De −3 dB (très bon) à −19,5 dB (très mauvais)", "De 0 % (nul) à 100 % (parfait)", "De +10 dBm (fort) à −10 dBm (faible)"],
    explanation: "Une mesure de −107 à −110 dBm, comme dans le TP, indique un signal faible."
  },
  {
    question: "Que mesure le RSRQ en 4G ?",
    correct: "La qualité du signal, de −3 dB (très bonne) à −19,5 dB (très mauvaise)",
    wrong: ["La distance entre le mobile et le relais, en mètres", "Le débit montant obtenu par le mobile, en Mbit/s", "Le nombre de cellules voisines captées par le mobile"],
    explanation: "−13 à −14 dB, comme dans le TP, correspond à une qualité moyenne voire basse."
  },
  {
    question: "Quel identifiant de cellule joue le rôle de « code couleur » local en 4G ?",
    correct: "Le PCI",
    wrong: ["Le CID", "Le TAC", "Le MCC"],
    explanation: "Le CID (ou ECI) identifie la cellule. Deux cellules voisines doivent avoir des PCI différents."
  },
  {
    question: "Comment s'appelle l'identifiant de zone de localisation en 4G ?",
    correct: "TAC (Tracking Area Code)",
    wrong: ["LAC (Location Area Code)", "PCI (Physical Cell Identity)", "ARFCN (numéro de canal)"],
    explanation: "En 2G/3G on parle de LAC (Location Area Code)."
  },
  {
    question: "Que représente l'ARFCN (ou UARFCN, EARFCN) ?",
    correct: "Le numéro du canal de fréquence utilisé",
    wrong: ["L'identifiant de l'abonné", "Le code de brouillage", "La puissance reçue"],
    explanation: "Des calculateurs en ligne donnent les fréquences montante et descendante correspondantes."
  },
  {
    question: "De quoi est composé le LAI (identifiant de zone de localisation) ?",
    correct: "MCC + MNC + LAC",
    wrong: ["IMSI + TMSI", "IMEI + LAC", "PCI + CID"],
    explanation: "Exemple : 208-01-2317. Il est unique au monde, ce qui permet de joindre le mobile, y compris en itinérance."
  },
  {
    question: "En 3G, deux cellules émettent sur la même fréquence. Comment le mobile les distingue-t-il ?",
    correct: "Chaque cellule utilise un code de brouillage différent",
    wrong: ["Par leur puissance seulement", "Il ne peut pas les distinguer", "Chaque cellule émet à un moment différent"],
    explanation: "Dans le TP : SC 299 pour la cellule serveuse et SC 430 pour la voisine, toutes deux sur l'UARFCN 3011."
  },
  {
    question: "Quel est le rôle du code d'étalement en 3G ?",
    correct: "Différencier les canaux physiques d'une même source",
    wrong: ["Différencier les sources (antennes ou téléphones)", "Chiffrer les données", "Choisir l'opérateur"],
    explanation: "Le code de brouillage, lui, différencie les sources. Il est attribué par le réseau."
  },
  {
    question: "Quel est le débit de chips en UMTS ?",
    correct: "3,84 Mchip/s",
    wrong: ["64 kchip/s", "1,244 Gchip/s", "200 kchip/s"],
    explanation: "Le débit binaire d'un canal vaut 3,84 Mchip/s / N, avec N la longueur du code d'étalement (4 à 512)."
  },
  {
    question: "À quoi sert le canal CPICH en 3G ?",
    correct: "À fournir un signal pilote connu, pour identifier la cellule et mesurer le signal",
    wrong: ["À transporter la voix pendant un appel téléphonique", "À diffuser les messages de paging vers les mobiles", "À permettre au mobile de demander un canal dédié"],
    explanation: "Il est émis à puissance constante (environ 10 % de la puissance du NodeB)."
  },
  {
    question: "Quel paramètre du RRC_CONNECTION_REQUEST indique le type de connexion demandée ?",
    correct: "establishmentCause",
    wrong: ["requestURI", "Alloc-ID", "PDP Address"],
    explanation: "Dans la capture, il indiquait un appel téléphonique."
  },
  {
    question: "Que font SECURITY_MODE_COMMAND et SECURITY_MODE_COMPLETE ?",
    correct: "Ils activent le chiffrement et le contrôle d'intégrité sur la liaison radio",
    wrong: ["Ils authentifient le relais radio auprès du mobile", "Ils attribuent une adresse IP au mobile pour internet", "Ils mettent fin à l'appel et libèrent le canal radio"],
    explanation: "Les messages avant cette procédure passent en clair. Après, la signalisation et la voix sont chiffrées."
  },
  {
    question: "Pourquoi le réseau envoie-t-il un IDENTITY_REQUEST pendant l'établissement de l'appel ?",
    correct: "Pour obtenir l'IMEI et vérifier que le téléphone n'est pas banni (EIR)",
    wrong: ["Pour obtenir le numéro de téléphone de l'appelé", "Pour calculer le Timing Advance selon la distance", "Pour préparer un handover vers une autre cellule"],
    explanation: "Ce message n'est pas lié à l'appel lui-même."
  },
  {
    question: "Quel message demande la connexion téléphonique et contient le numéro appelé ?",
    correct: "SETUP",
    wrong: ["CONNECT", "ALERTING", "CALL PROCEEDING"],
    explanation: "Dans un appel sortant, le SETUP montant ne contient pas le numéro de l'appelant."
  },
  {
    question: "Quel est l'ordre des messages d'un appel en mode circuit ?",
    correct: "SETUP, CALL PROCEEDING, ALERTING, CONNECT, CONNECT ACKNOWLEDGE",
    wrong: ["CONNECT, SETUP, ALERTING, CALL PROCEEDING", "ALERTING, SETUP, CONNECT, RELEASE", "SETUP, CONNECT, ALERTING, DISCONNECT"],
    explanation: "Fin de l'appel : DISCONNECT, RELEASE, RELEASE COMPLETE."
  },
  {
    question: "Le DISCONNECT est en sens descendant (downlink). Qui a raccroché ?",
    correct: "L'interlocuteur distant",
    wrong: ["Le téléphone de la capture", "Le réseau, à cause d'une erreur", "On ne peut pas savoir"],
    explanation: "Un message descendant vient du réseau, donc de l'autre côté de l'appel."
  },
  {
    question: "Quel message le mobile émet-il quand il change de zone de localisation ?",
    correct: "LOCATION_UPDATING_REQUEST",
    wrong: ["ATTACH_REQUEST", "PAGING", "SETUP"],
    explanation: "Le réseau répond par LOCATION_UPDATING_ACCEPT, qui contient la nouvelle zone (LAC 2310 dans le TP)."
  },
  {
    question: "Quel identifiant temporaire est utilisé pour les données (domaine paquet) ?",
    correct: "Le P-TMSI",
    wrong: ["Le TMSI", "L'IMEI", "Le TAC"],
    explanation: "Le TMSI sert au domaine circuit (voix). Le P-TMSI sert au domaine paquet, sur une zone de routage."
  },
  {
    question: "En 3G, quel message ouvre l'accès à internet après l'ATTACH ?",
    correct: "ACTIVATE_PDP_CONTEXT_REQUEST",
    wrong: ["RRC_CONNECTION_REQUEST", "SETUP", "LOCATION_UPDATING_REQUEST"],
    explanation: "L'ATTACH enregistre le mobile sur le réseau data. Le contexte PDP ouvre la connexion IP."
  },
  {
    question: "Que contient l'ACTIVATE_PDP_CONTEXT_ACCEPT ?",
    correct: "L'adresse IP du mobile, l'APN, la QoS négociée et les serveurs DNS",
    wrong: ["La clé Ki et l'IMSI de l'abonné, pour l'authentifier", "Le numéro appelé et la durée maximale de l'appel", "Le code de brouillage et la fréquence de la cellule"],
    explanation: "En 4G, l'équivalent du contexte PDP est l'EPS Bearer."
  },
  {
    question: "En 4G, la distance mobile–eNodeB vaut TA × 78 m. Si TA = 5, quelle est la distance ?",
    correct: "390 m",
    wrong: ["78 m", "15,6 m", "3,9 km"],
    explanation: "5 × 78 = 390 m."
  },
  {
    question: "En 2G, comment est codé le Rx Level ?",
    correct: "Puissance reçue en dBm + 110",
    wrong: ["Puissance reçue en mW × 100", "Puissance reçue en dBm − 30", "Rapport signal/bruit en %"],
    explanation: "Rx Level = 0 correspond à −110 dBm, le seuil de sensibilité des mobiles."
  },
  {
    question: "Quelle est la largeur d'un canal 3G, comparée à un canal 2G ?",
    correct: "5 MHz contre 200 kHz",
    wrong: ["200 kHz contre 5 MHz", "20 MHz contre 1 MHz", "Identique"],
    explanation: "En 3G, les opérateurs ont peu de canaux, mais très larges : les transmissions se superposent et sont séparées par des codes (CDMA)."
  }
]);
