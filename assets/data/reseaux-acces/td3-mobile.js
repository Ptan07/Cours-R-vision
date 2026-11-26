/* TD 3 : téléphonie mobile */
RC.registerQuiz("reseaux-acces", "td3-mobile", [
  {
    question: "Quelle fréquence d'échantillonnage utilise le codec G.711 pour une voix de 300 à 3 400 Hz ?",
    correct: "8 000 Hz",
    wrong: ["6 800 Hz", "3 400 Hz", "44 100 Hz"],
    explanation: "Shannon impose f_e > 2 × 3 400 = 6 800 Hz. On prend une valeur ronde : 8 000 Hz (fréquence de Shannon = 4 000 Hz)."
  },
  {
    question: "Quel est le débit du codec G.711 ?",
    correct: "64 kbit/s",
    wrong: ["8 kbit/s", "16 kbit/s", "88,8 kbit/s"],
    explanation: "8 bits par échantillon × 8 000 échantillons/s = 64 000 bit/s."
  },
  {
    question: "Quel intérêt a la loi A (pas de quantification variable) de G.711 ?",
    correct: "Avec 8 bits, on a une précision équivalente à environ 12 bits pour les sons faibles",
    wrong: ["Elle double le débit pour améliorer la qualité de la voix", "Elle supprime automatiquement les silences de la conversation", "Elle chiffre la voix avant l'envoi sur le réseau"],
    explanation: "Les sons faibles sont quantifiés plus finement que les sons forts."
  },
  {
    question: "Avec 160 échantillons par paquet RTP, combien de paquets envoie-t-on par seconde ?",
    correct: "50 paquets/s (un toutes les 20 ms)",
    wrong: ["160 paquets/s (un toutes les 6,25 ms)", "8 000 paquets/s (un toutes les 125 µs)", "20 paquets/s (un toutes les 50 ms)"],
    explanation: "8 000 / 160 = 50 paquets par seconde."
  },
  {
    question: "Quel est le débit d'un flux RTP G.711 sur GPON avec les en-têtes (GEM, Ethernet, IP, UDP, RTP) ?",
    correct: "Environ 88,8 kbit/s",
    wrong: ["64 kbit/s", "Environ 128 kbit/s", "Environ 8,88 kbit/s"],
    explanation: "222 octets × 8 × 50 paquets/s = 88 800 bit/s. Les en-têtes ajoutent 39 %."
  },
  {
    question: "Sur quel canal le mobile demande-t-il un canal dédié ?",
    correct: "Le canal d'accès aléatoire (RACH), sur la voie balise",
    wrong: ["Un canal dédié, déjà authentifié et chiffré", "Le canal de paging (PCH), en sens montant", "Le tunnel GTP vers la passerelle serveuse"],
    explanation: "À ce moment, le mobile n'a encore aucun canal à lui et n'est pas authentifié."
  },
  {
    question: "Pourquoi la demande de canal dédié doit-elle être très courte ?",
    correct: "Pour limiter le risque de collision avec les autres mobiles",
    wrong: ["Pour ne pas épuiser la clé Ki de la carte SIM", "Parce qu'elle est chiffrée et que c'est coûteux", "Pour ne pas réveiller les autres relais radio"],
    explanation: "Les mobiles ne s'entendent pas entre eux (duplex en fréquence) : plusieurs peuvent émettre en même temps."
  },
  {
    question: "À quoi sert le nombre aléatoire envoyé avec la demande de canal dédié ?",
    correct: "D'étiquette : le mobile le retrouve dans l'allocation pour savoir qu'elle est pour lui",
    wrong: ["Il sert à calculer la clé de chiffrement de la communication", "Il indique au réseau la fréquence que le mobile veut utiliser", "Il prouve l'identité de l'abonné à la place de la clé Ki"],
    explanation: "Si personne ne répond, le mobile recommence après un délai aléatoire pour éviter une nouvelle collision."
  },
  {
    question: "Que contient le message d'allocation de canal ?",
    correct: "Le canal dédié attribué, le nombre aléatoire, le TA et la puissance",
    wrong: ["La clé Ki et l'IMSI de l'abonné, envoyés en clair", "L'adresse IP attribuée au mobile pour internet", "Le numéro de l'appelé et la durée maximale de l'appel"],
    explanation: "Il décrit fréquence(s), intervalle(s) de temps, modulation et codage."
  },
  {
    question: "Pourquoi l'authentification se fait-elle avant le chiffrement ?",
    correct: "Le réseau doit connaître l'abonné pour calculer la même clé de chiffrement",
    wrong: ["Parce que le chiffrement est plus lent que l'authentification", "Parce que la norme l'impose, sans raison technique", "Pour économiser la batterie du mobile pendant l'appel"],
    explanation: "La clé de chiffrement n'est jamais transmise : elle est calculée des deux côtés à partir de la clé secrète de l'abonné."
  },
  {
    question: "En GSM, comment la clé de chiffrement Kc est-elle obtenue ?",
    correct: "Kc = A8(Ki, RAND), avec le même RAND que l'authentification",
    wrong: ["Elle est envoyée par le réseau en clair", "Kc = A3(IMSI, TMSI)", "Elle est tirée au hasard par le mobile"],
    explanation: "SRES = A3(Ki, RAND) sert à l'authentification, Kc = A8(Ki, RAND) au chiffrement."
  },
  {
    question: "Quelle est l'utilité de la procédure IMSI Detach ?",
    correct: "Le réseau sait que le mobile est éteint : les appels vont direct à la messagerie",
    wrong: ["Elle efface les données de la carte SIM à l'extinction", "Elle libère l'adresse IP attribuée par la passerelle", "Elle permet au mobile de changer d'opérateur à l'allumage"],
    explanation: "Plus de paging inutile dans toutes les cellules : on économise des ressources et l'appelant n'attend pas."
  },
  {
    question: "Lors d'un IMSI Attach, quel élément note la zone où joindre l'abonné ?",
    correct: "Le registre des abonnés (HLR / HSS)",
    wrong: ["Le relais radio", "La carte SIM", "La passerelle internet"],
    explanation: "Le registre des visiteurs (VLR, ou MME en 4G) enregistre le mobile et prévient le registre des abonnés."
  },
  {
    question: "Comment localiser un mobile à partir du Timing Advance ?",
    correct: "Avec les TA de 3 relais : le mobile est à l'intersection des 3 anneaux",
    wrong: ["Un seul TA suffit à donner la position exacte du mobile", "Avec l'IMEI, qui contient la position du téléphone", "Avec le TMSI, qui change selon la cellule occupée"],
    explanation: "Un TA donne seulement un anneau autour d'un relais (précision d'environ 70 m en 4G). C'est de la trilatération."
  },
  {
    question: "Un mobile en veille depuis plusieurs minutes a-t-il sa liaison radio active ?",
    correct: "Non, les ressources radio sont libérées",
    wrong: ["Oui, en permanence", "Oui, mais seulement en montant", "Seulement s'il est en 5G"],
    explanation: "Les ressources radio sont rares : elles sont libérées dès que le mobile ne communique plus."
  },
  {
    question: "En veille, entre quels éléments est établi le tunnel GTP ?",
    correct: "Entre la passerelle serveuse (S-GW) et la passerelle internet (P-GW)",
    wrong: ["Entre le mobile et le relais radio (eNodeB)", "Entre deux relais radio voisins (eNodeB)", "Entre le registre des abonnés (HSS) et le MME"],
    explanation: "Quand la radio est active, un second tunnel relie le relais radio à la passerelle serveuse."
  },
  {
    question: "Le premier message de paging vers un mobile en veille est envoyé…",
    correct: "à tous les mobiles de la zone de localisation",
    wrong: ["uniquement au relais le plus proche", "au registre des abonnés", "directement au mobile, sur un canal dédié"],
    explanation: "En veille, le réseau ne connaît que la zone, pas la cellule."
  },
  {
    question: "Le paging est-il chiffré ? Comment protège-t-on l'identité de l'appelé ?",
    correct: "Non ; on utilise le TMSI, qu'un espion ne peut pas relier à l'abonné",
    wrong: ["Oui, avec la clé Kc calculée lors de l'attachement", "Oui, avec un chiffrement AES-128 propre à la cellule", "Non, et l'IMSI de l'appelé est donc visible par tous"],
    explanation: "Il n'y a pas encore d'authentification : le paging passe en clair sur la voie balise."
  },
  {
    question: "Un mobile change de cellule dans la même zone de localisation. Le tunnel S-GW ↔ P-GW change-t-il ?",
    correct: "Non, seul le tronçon relais ↔ passerelle serveuse est déplacé",
    wrong: ["Oui, il est entièrement recréé vers une nouvelle P-GW", "Oui, et le mobile reçoit une nouvelle adresse IP", "Le tunnel est supprimé jusqu'au prochain appel"],
    explanation: "Le mobile dépend toujours de la même passerelle serveuse."
  },
  {
    question: "Un abonné Bouygues Telecom se connecte à New York. Où ressort son trafic internet ?",
    correct: "En France, par la passerelle internet de Bouygues",
    wrong: ["À New York, chez l'opérateur visité", "Au point d'échange le plus proche", "Il n'a pas accès à internet"],
    explanation: "Le tunnel GTP va de la passerelle serveuse américaine jusqu'à la P-GW de Bouygues : l'adresse IP publique est française."
  },
  {
    question: "Quel est le nom 4G du registre des visiteurs ?",
    correct: "MME",
    wrong: ["HSS", "S-GW", "eNodeB"],
    explanation: "Relais = eNodeB, passerelle serveuse = S-GW, passerelle internet = P-GW, registre des abonnés = HSS, zone = Tracking Area."
  }
]);
