/* TP 2 : ToIP, protocoles SIP et RTP */
RC.registerQuiz("reseaux-acces", "tp2-toip", [
  {
    question: "Qu'est-ce qu'un User Agent (UA) en SIP ?",
    correct: "Un téléphone IP ou un softphone, à la fois client et serveur SIP",
    wrong: ["Le serveur qui enregistre les utilisateurs", "Le serveur qui relaie les appels", "Le codec audio"],
    explanation: "Client SIP pour émettre les appels, serveur SIP pour les recevoir."
  },
  {
    question: "Quelle est la forme d'une URI SIP ?",
    correct: "sip:nom@domaine.com",
    wrong: ["http://nom.domaine.com", "nom@domaine.com:5060/sip", "tel://domaine/nom"],
    explanation: "On trouve aussi sip:numero@domaine (ex. sip:101@10.102.71.22)."
  },
  {
    question: "Quelle méthode SIP enregistre un utilisateur auprès du registrar ?",
    correct: "REGISTER",
    wrong: ["INVITE", "OPTIONS", "ACK"],
    explanation: "Elle lie l'adresse permanente de l'utilisateur à sa position courante (son adresse IP)."
  },
  {
    question: "Quelle méthode SIP commence une session (un appel) ?",
    correct: "INVITE",
    wrong: ["REGISTER", "BYE", "CANCEL"],
    explanation: "ACK confirme l'établissement, CANCEL annule un INVITE en attente, BYE termine la session."
  },
  {
    question: "Quels sont les 4 messages échangés lors de l'enregistrement d'un téléphone ?",
    correct: "REGISTER, 401 Unauthorized, REGISTER avec authentification, 200 OK",
    wrong: ["INVITE, 100 Trying, 180 Ringing, 200 OK", "REGISTER, 200 OK, ACK, BYE", "OPTIONS, 401, INVITE, ACK"],
    explanation: "Le serveur refuse d'abord et envoie le nonce, puis le téléphone renvoie sa requête avec la réponse calculée."
  },
  {
    question: "Pourquoi précise-t-on une URI dans SIP alors que l'adresse IP désigne déjà le destinataire ?",
    correct: "L'IP désigne une machine, l'URI désigne un utilisateur ou un service",
    wrong: ["Parce que SIP ne sait pas lire l'adresse IP", "Pour chiffrer le message avec le nom de l'utilisateur", "Parce que l'adresse IP change à chaque paquet"],
    explanation: "Une même machine peut héberger plusieurs utilisateurs SIP."
  },
  {
    question: "Quel port est indiqué dans le champ Via du téléphone dans la capture du TP ?",
    correct: "5060 en UDP",
    wrong: ["80 en TCP", "5061 en TCP", "4004 en UDP"],
    explanation: "5060 est le port SIP par défaut (5061 pour SIPS, chiffré)."
  },
  {
    question: "Quelle fonction de hachage utilise l'authentification digest d'Asterisk ?",
    correct: "MD5 (clés de 128 bits)",
    wrong: ["SHA-256", "AES-128", "CRC-32"],
    explanation: "Clé = MD5(A1:nonce:A2) avec A1 = MD5(username:realm:password) et A2 = MD5(method:digestURI)."
  },
  {
    question: "À quoi sert le « nonce » envoyé par le serveur ?",
    correct: "C'est un nombre aléatoire qui rend chaque réponse d'authentification différente",
    wrong: ["C'est le mot de passe de l'utilisateur, chiffré en MD5", "C'est l'adresse IP du serveur, codée en hexadécimal", "C'est le numéro de téléphone de l'appelé, haché"],
    explanation: "Une réponse interceptée ne peut pas être réutilisée, car le nonce change."
  },
  {
    question: "Lors d'un appel, quel message contient la réponse d'authentification finale ?",
    correct: "Le second INVITE",
    wrong: ["Le premier INVITE", "Le 401 Unauthorized", "Le BYE"],
    explanation: "Le premier INVITE est refusé (401) avec nonce, realm et algorithme. Le téléphone acquitte, puis renvoie un INVITE authentifié."
  },
  {
    question: "Quelle partie supplémentaire contient le premier INVITE ?",
    correct: "Un corps SDP (Session Description Protocol)",
    wrong: ["Un en-tête RTP (Real-time Transport Protocol)", "Un certificat TLS (Transport Layer Security)", "Une trame GEM (GPON Encapsulation Method)"],
    explanation: "SDP décrit la session : flux médias, codecs, ports…"
  },
  {
    question: "Quel protocole transporte la voix une fois l'appel établi ?",
    correct: "RTP",
    wrong: ["SIP", "SDP", "HTTP"],
    explanation: "Le choix de RTP est en théorie indépendant de SIP."
  },
  {
    question: "Pourquoi la voix sur IP utilise-t-elle UDP et non TCP ?",
    correct: "Mieux vaut perdre un paquet que le recevoir en retard",
    wrong: ["UDP est plus sécurisé que TCP pour la voix", "TCP ne fonctionne pas sur un réseau IPv4", "UDP garantit que les paquets arrivent dans l'ordre"],
    explanation: "TCP retransmet et acquitte, ce qui ajoute du retard incompatible avec le temps réel."
  },
  {
    question: "Dans le TP, par où passent les paquets RTP ?",
    correct: "Par le serveur Asterisk, qui sert de relais RTP",
    wrong: ["Directement de téléphone à téléphone, toujours", "Par le serveur DNS", "Par le registrar uniquement"],
    explanation: "Selon la configuration, le proxy peut relayer RTP ou laisser les téléphones échanger directement."
  },
  {
    question: "Quel est l'écart entre deux paquets RTP consécutifs ?",
    correct: "Environ 20 ms",
    wrong: ["Environ 125 µs", "Environ 1 s", "Environ 2 ms"],
    explanation: "On le lit dans Wireshark : Téléphonie > RTP > Flux RTP > Analyse, colonne Delta."
  },
  {
    question: "Chaque paquet RTP transporte 160 octets utiles toutes les 20 ms. Quel est le débit utile ?",
    correct: "64 kbit/s",
    wrong: ["85,6 kbit/s", "160 kbit/s", "8 kbit/s"],
    explanation: "160 octets × 50 paquets/s = 8 000 octets/s = 64 kbit/s."
  },
  {
    question: "Quel était le débit brut mesuré, en-têtes compris (trame de 214 octets) ?",
    correct: "Environ 85,6 kbit/s",
    wrong: ["64 kbit/s", "Environ 170 kbit/s", "Environ 10,7 kbit/s"],
    explanation: "214 octets × 50 × 8 = 85 600 bit/s (en-têtes Ethernet, IPv4, UDP et RTP en plus des 160 octets)."
  },
  {
    question: "Quelle taille fait l'en-tête RTP observé dans le TP ?",
    correct: "12 octets",
    wrong: ["20 octets", "8 octets", "160 octets"],
    explanation: "172 octets de payload RTP − 12 octets d'en-tête = 160 octets de voix."
  },
  {
    question: "Comment repère-t-on un silence dans les échantillons G.711 ?",
    correct: "Tous les octets sont identiques (D5 en hexadécimal)",
    wrong: ["Le paquet RTP est envoyé sans aucune donnée", "Il n'y a plus du tout de paquets RTP", "Tous les octets valent 00 en hexadécimal"],
    explanation: "Les échantillons d'un silence sont tous égaux à D5."
  },
  {
    question: "Quelle commande Asterisk vérifie que les téléphones sont enregistrés (ancienne configuration sip.conf) ?",
    correct: "sip show peers",
    wrong: ["sip register all", "show phones", "asterisk -peers"],
    explanation: "On ouvre d'abord la console avec asterisk -rvvv."
  }
]);
