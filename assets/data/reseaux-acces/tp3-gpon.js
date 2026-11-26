/* TP 3 : FTTH GPON (OLT TP-Link DS-P7001-04 et box XC220-G3V) */
RC.registerQuiz("reseaux-acces", "tp3-gpon", [
  {
    question: "Combien de box un port PON de l'OLT du TP peut-il connecter, avec des splitters ?",
    correct: "Jusqu'à 128",
    wrong: ["Jusqu'à 4", "Jusqu'à 32", "Jusqu'à 1 024"],
    explanation: "L'OLT a 4 ports PON à 2,4 Gbit/s, chacun jusqu'à 128 box."
  },
  {
    question: "Pourquoi insère-t-on un atténuateur de 10 dB entre l'OLT et la box ?",
    correct: "Un signal optique trop fort peut endommager la box",
    wrong: ["Pour chiffrer le signal entre l'OLT et la box", "Pour simuler une coupure de fibre pendant le TP", "Pour passer de 1490 nm à 1310 nm"],
    explanation: "10 dB correspond à peu près à 8 ou 9 km de fibre, un splitter 1/4 et quelques soudures et connecteurs."
  },
  {
    question: "Quelle adresse donner au PC pour joindre l'OLT à 192.168.1.1 par défaut ?",
    correct: "192.168.1.20/24, sans passerelle par défaut",
    wrong: ["192.168.1.1/24 avec passerelle", "10.102.71.20/16", "Une adresse en DHCP"],
    explanation: "Cette interface n'est pas celle qui va vers internet : pas besoin de passerelle."
  },
  {
    question: "Quelle authentification de la box a-t-on choisie pour l'enregistrer sur l'OLT ?",
    correct: "Par numéro de série (SN)",
    wrong: ["Par mot de passe", "Par adresse MAC", "Par certificat"],
    explanation: "L'OLT découvre les box (Autofind), puis on enregistre celle trouvée avec son SN."
  },
  {
    question: "Quel réglage d'Aging Time évite d'avoir à enregistrer la box trop vite ?",
    correct: "No Aging",
    wrong: ["1 seconde", "Auto", "Reset"],
    explanation: "Aging Time est le délai pour enregistrer une box trouvée par l'OLT."
  },
  {
    question: "Quels statuts confirment qu'une box est bien reconnue par l'OLT ?",
    correct: "Online, Success et Match",
    wrong: ["Offline, Pending et Mismatch", "Up, Down et Idle", "Active, Blocked et Error"],
    explanation: "Si ce n'est pas le cas, il y a un problème sur la ligne."
  },
  {
    question: "Combien de T-Cont peut-on configurer sur la box du TP ?",
    correct: "15",
    wrong: ["1", "256", "128"],
    explanation: "La box accepte 15 T-Cont, 256 ports GEM et 1 compte VoIP (SIP)."
  },
  {
    question: "Entre quelles valeurs la puissance reçue par une box doit-elle se situer selon la norme GPON ?",
    correct: "Entre −8 dBm et −28 dBm",
    wrong: ["Entre 0 et +10 dBm", "Entre −50 et −100 dBm", "Entre −1 et −3 dBm"],
    explanation: "Dans le TP, la box recevait environ −11,3 dBm et émettait environ +2,4 dBm."
  },
  {
    question: "De quoi a besoin un abonnement triple play simple ?",
    correct: "3 ports GEM (data, ToIP, TVoIP) et 1 T-Cont",
    wrong: ["1 port GEM et 3 T-Cont (un par service)", "3 fibres optiques (une par service)", "3 OLT différents (un par service)"],
    explanation: "Un T-Cont est un profil de QoS montant qui peut contenir plusieurs ports GEM."
  },
  {
    question: "Quelle est la distance OLT–ONU maximale par défaut ?",
    correct: "20 km",
    wrong: ["60 km", "10 km", "128 km"],
    explanation: "Par défaut, de 0 à 20 km. On peut configurer jusqu'à 60 km."
  },
  {
    question: "Quel débit maximal le port PON du TP indiquait-il ?",
    correct: "Environ 1,2 à 1,3 Gbit/s (débit montant)",
    wrong: ["10 Gbit/s (débit du port SFP+)", "100 Mbit/s (débit d'un port Ethernet)", "38 880 octets/s (une trame)"],
    explanation: "Ça correspond au débit montant GPON (1,244 Gbit/s)."
  },
  {
    question: "Pourquoi crée-t-on une interface IP sur le VLAN 1 de l'OLT ?",
    correct: "Pour administrer l'OLT depuis le réseau de la salle",
    wrong: ["Pour donner l'accès à internet aux box", "Pour chiffrer les trames GEM descendantes", "Pour activer le Wi-Fi des box connectées"],
    explanation: "Par défaut l'OLT est un switch. En entreprise, on utiliserait un VLAN d'administration dédié."
  },
  {
    question: "Dans la configuration WAN de la box, quel rôle lui donne-t-on ?",
    correct: "Routeur NAT, avec client DHCP côté WAN et serveur DHCP côté LAN",
    wrong: ["Simple pont (bridge), sans adresse IP ni NAT", "Serveur SIP qui gère les téléphones de la salle", "OLT secondaire qui enregistre les autres box"],
    explanation: "Comme une box domestique : adresse publique dynamique. N'oubliez pas de pousser la configuration (Push)."
  },
  {
    question: "À quoi sert le Band Steering ?",
    correct: "À orienter les appareils Wi-Fi vers la bande la plus adaptée (2,4 ou 5 GHz)",
    wrong: ["À chiffrer le Wi-Fi avec une clé différente par bande", "À choisir automatiquement l'opérateur le moins chargé", "À régler la puissance optique reçue par la box"],
    explanation: "Le choix dépend de l'atténuation et de l'encombrement de chaque bande."
  },
  {
    question: "De quoi a-t-on besoin pour configurer la ToIP sur la box ?",
    correct: "Identifiant et mot de passe SIP, et l'adresse du proxy et du registrar",
    wrong: ["L'IMSI et la clé Ki de la carte SIM de l'abonné", "Le numéro de série de l'OLT et son adresse IP", "Le Port-ID GEM et l'Alloc-ID du T-Cont voix"],
    explanation: "Ici, l'Asterisk des camarades joue les deux rôles : proxy et registrar ont la même adresse (port 5060)."
  },
  {
    question: "Quel profil DBA réserve un débit même s'il n'est pas utilisé (typiquement pour la ToIP) ?",
    correct: "Fix",
    wrong: ["Max", "Assure", "Assure+Max"],
    explanation: "Ce débit n'est utilisable par aucune autre box, même sans appel en cours."
  },
  {
    question: "Quel profil DBA limite le débit sans rien garantir, typiquement pour internet ?",
    correct: "Max",
    wrong: ["Fix", "Assure", "Fix+Assure+Max"],
    explanation: "On limite le débit de chaque box pour ne pas pénaliser les autres box de la fibre."
  },
  {
    question: "Quel type de profil DBA choisir pour « dataSimple » (minimum 10 Mbit/s, maximum 100 Mbit/s) ?",
    correct: "Assure+Max",
    wrong: ["Fix", "Max", "Assure"],
    explanation: "Assure garantit le minimum en cas de besoin, Max plafonne le débit. Profil typique de l'IPTV."
  },
  {
    question: "Pourquoi le débit configuré n'est-il pas exactement 10 Mbit/s ?",
    correct: "Le débit est alloué par pas fixes (1 octet par trame = 64 kbit/s)",
    wrong: ["L'OLT est défectueux et arrondit mal les valeurs", "La fibre atténue une partie du débit configuré", "Le Wi-Fi de la box consomme une partie du débit"],
    explanation: "10 Mbit/s n'est pas un multiple exact de 64 kbit/s : la valeur est arrondie."
  },
  {
    question: "À quoi est associé un profil DBA ?",
    correct: "À un T-Cont",
    wrong: ["À un port Ethernet", "À un VLAN", "À une longueur d'onde"],
    explanation: "Le profil de ligne contient les T-Cont (avec leur DBA), les ports GEM et les règles de mapping."
  },
  {
    question: "Lequel de ces critères ne sert PAS à associer un port GEM à un trafic utilisateur ?",
    correct: "L'adresse MAC du PC de l'abonné",
    wrong: ["Le VLAN", "Le port physique de la box", "La priorité"],
    explanation: "On mappe par VLAN, port, priorité, ou une combinaison (ex. port 3 + VLAN 20 + priorité 3 pour l'IPTV)."
  },
  {
    question: "Pourquoi faut-il chiffrer au moins le port GEM de la connexion internet ?",
    correct: "Le signal descendant est reçu par toutes les box",
    wrong: ["Pour accélérer le débit de la connexion internet", "Parce que la télévision l'exige pour fonctionner", "Pour économiser de l'énergie sur la box"],
    explanation: "Le splitter copie tout le signal vers chaque box : sans chiffrement, un voisin pourrait lire le trafic internet des autres. C'est moins crucial pour la TV, identique pour tout le monde."
  },
  {
    question: "Que signifie OMCC ?",
    correct: "ONT Management and Control Channel : le canal de gestion à distance de la box",
    wrong: ["Optical Multimode Coupler Control : réglage des coupleurs", "Open Mobile Core Configuration : config du cœur mobile", "OLT Main Clock Channel : horloge de synchronisation"],
    explanation: "C'est par ce canal que l'OLT configure la box (OMCI)."
  }
]);
