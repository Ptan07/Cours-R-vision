/* Cours 2, partie 2 : téléphonie (circuit et IP) et réseaux mobiles 1G à 5G */
RC.registerQuiz("reseaux-acces", "cours-mobile", [
  {
    question: "En téléphonie en mode circuit, que se passe-t-il une fois la liaison établie ?",
    correct: "Les échantillons de voix sont recopiés de bout en bout sans protocole",
    wrong: ["Chaque échantillon est envoyé dans un paquet IP", "La voix passe par SIP", "Le circuit change à chaque échantillon"],
    explanation: "Tout se passe comme si les téléphones étaient reliés directement par des fils, pendant toute la communication."
  },
  {
    question: "Qu'est-ce que la signalisation DTMF ?",
    correct: "Un codage des touches par des couples de fréquences sinusoïdales",
    wrong: ["Un codage par déconnexions successives de la ligne", "Un protocole de la 4G", "Un chiffrement de la voix"],
    explanation: "DTMF = Dual Tone Multi Frequency. Avant, le cadran codait le chiffre 6 par 6 déconnexions de la ligne."
  },
  {
    question: "Quel protocole joue le rôle de signalisation téléphonique en téléphonie sur IP ?",
    correct: "SIP",
    wrong: ["RTP", "DHCP", "GTP"],
    explanation: "SIP gère la connexion (port 5060, et 5061 pour SIPS). Les échantillons de voix passent par RTP, sur UDP."
  },
  {
    question: "Dans SIP, quel élément associe le numéro d'un téléphone à son adresse IP ?",
    correct: "Le registrar",
    wrong: ["Le User Agent", "Le proxy RTP", "Le DNS"],
    explanation: "Le registrar enregistre les téléphones authentifiés. Le proxy utilise cette base pour transmettre les appels."
  },
  {
    question: "Que signifie la réponse SIP 401 lors d'un enregistrement ?",
    correct: "Une authentification (identifiant + mot de passe) est demandée",
    wrong: ["Le téléphone appelé est introuvable sur le réseau", "L'enregistrement est accepté sans autre échange", "Le serveur est en panne et ne peut pas répondre"],
    explanation: "Le téléphone renvoie ensuite sa requête avec la réponse d'authentification, et reçoit 200 OK."
  },
  {
    question: "Quelle était la principale faiblesse de sécurité de la 1G ?",
    correct: "Elle était analogique, donc non chiffrée",
    wrong: ["Elle utilisait des cartes SIM copiables", "Elle transmettait sur internet", "Elle n'avait pas d'antenne"],
    explanation: "1G (années 1980) : 450 MHz, quelques émetteurs puissants sur des points hauts, pas de continuité entre zones."
  },
  {
    question: "Pourquoi le GSM (2G) a-t-il adopté une architecture cellulaire ?",
    correct: "Pour limiter la puissance des mobiles et réutiliser les fréquences",
    wrong: ["Pour passer toute la voix et les données en IP", "Pour supprimer les cartes SIM et l'authentification", "Pour atteindre des débits de l'ordre du Gbit/s"],
    explanation: "Petits mobiles avec une bonne autonomie, et grande capacité grâce à la réutilisation des fréquences dans des cellules non voisines."
  },
  {
    question: "Quel débit data offrait le GSM « de base » ?",
    correct: "Environ 9 kbit/s",
    wrong: ["Environ 171 kbit/s", "Environ 300 kbit/s", "Plusieurs Mbit/s"],
    explanation: "GPRS (2,5G) : 171 kbit/s. EDGE : 300 kbit/s. 3G : plusieurs Mbit/s."
  },
  {
    question: "Quel progrès de sécurité apporte la 3G par rapport à la 2G ?",
    correct: "L'authentification des relais radio (contre les IMSI catchers)",
    wrong: ["Le chiffrement de la voix, absent en 2G", "L'apparition de la carte SIM pour l'abonné", "Le passage de la voix en téléphonie sur IP"],
    explanation: "En 2G, seul le mobile s'authentifie : un faux relais peut se faire passer pour le réseau."
  },
  {
    question: "Quelle génération est « tout IP », y compris pour la voix et les SMS ?",
    correct: "La 4G (LTE)",
    wrong: ["La 2G", "La 3G", "La 1G"],
    explanation: "En 2G et 3G, la voix reste en mode circuit. En 4G, la voix passe en ToIP."
  },
  {
    question: "Qu'est-ce que le network slicing de la 5G ?",
    correct: "Fournir plusieurs réseaux virtuels adaptés à différents services",
    wrong: ["Découper chaque cellule en trois secteurs d'antenne", "Partager une même antenne entre plusieurs opérateurs", "Diviser le débit de la cellule par le nombre d'abonnés"],
    explanation: "Grâce au SDN : un réseau faible latence, un réseau faible consommation, un réseau haut débit…"
  },
  {
    question: "Quel usage de la 5G vise un très grand nombre d'objets à faible débit et faible consommation ?",
    correct: "mIoT (massive Internet of Things)",
    wrong: ["eMBB (enhanced Mobile Broadband)", "URLLC (Ultra Reliable Low Latency)", "VoLTE (Voice over LTE)"],
    explanation: "eMBB = haut débit (4G améliorée). URLLC = faible latence et haute fiabilité (drones, voitures autonomes)."
  },
  {
    question: "Pourquoi les grandes cellules utilisent-elles plutôt des fréquences basses (ex. 700 MHz) ?",
    correct: "Elles sont moins atténuées par les obstacles",
    wrong: ["Elles offrent plus de débit", "Elles sont moins chères à l'achat", "Elles évitent le paging"],
    explanation: "Les fréquences élevées sont réservées aux petites cellules."
  },
  {
    question: "Pourquoi deux cellules voisines utilisent-elles des fréquences différentes ?",
    correct: "Pour limiter les interférences",
    wrong: ["Pour augmenter le débit de chaque mobile", "Pour séparer les opérateurs", "Pour faciliter le paging"],
    explanation: "C'est la notion de « code couleur », comme deux pays voisins de couleurs différentes sur une carte."
  },
  {
    question: "Qu'est-ce qui identifie le téléphone (le matériel) lui-même ?",
    correct: "L'IMEI",
    wrong: ["L'IMSI", "Le TMSI", "Le MCC"],
    explanation: "IMEI = identité de l'équipement (un par emplacement SIM). IMSI = identité de l'abonné, stockée dans la carte SIM."
  },
  {
    question: "Que vaut le MCC (code pays) de la France ?",
    correct: "208",
    wrong: ["228", "33", "01"],
    explanation: "228 = Suisse. 33 est l'indicatif téléphonique, pas le MCC."
  },
  {
    question: "Quel MNC correspond à Orange ?",
    correct: "01",
    wrong: ["10", "20", "15"],
    explanation: "Orange = 01, SFR = 10, Bouygues Telecom = 20, Free Mobile = 15."
  },
  {
    question: "Quelle clé secrète, stockée dans la carte SIM, sert à l'authentification ?",
    correct: "Ki",
    wrong: ["TMSI", "ICCID", "RAND"],
    explanation: "Ki est connue de la SIM et du réseau. Elle n'est jamais transmise sur la voie radio."
  },
  {
    question: "Comment s'appelle le relais radio en 4G ?",
    correct: "eNodeB",
    wrong: ["BTS", "NodeB", "gNodeB"],
    explanation: "2G : BTS. 3G : NodeB. 4G : eNodeB. 5G : gNodeB."
  },
  {
    question: "Quel est le rôle de la passerelle internet (P-GW en 4G) ?",
    correct: "C'est le routeur NAT qui relie le réseau de l'opérateur à internet",
    wrong: ["Elle dessert les mobiles d'une zone de localisation", "Elle stocke les abonnés", "Elle gère les fréquences"],
    explanation: "La passerelle serveuse (S-GW) dessert une zone de localisation. La P-GW est la sortie vers internet."
  },
  {
    question: "Comment s'appelle le registre des abonnés en 4G ?",
    correct: "HSS",
    wrong: ["HLR", "UDM", "VLR"],
    explanation: "HLR en 2G/3G, HSS en 4G, UDM en 5G."
  },
  {
    question: "Qu'est-ce qu'un MVNO ?",
    correct: "Un opérateur sans infrastructure qui utilise le réseau d'un autre",
    wrong: ["Un type de relais radio 5G installé dans les bâtiments", "Le registre qui enregistre les visiteurs d'une zone", "Une carte SIM virtuelle téléchargée dans le téléphone"],
    explanation: "Exemples : NRJ Mobile, Auchan Telecom… Ils achètent des communications en gros."
  },
  {
    question: "Que contient la liste noire de l'EIR ?",
    correct: "Les mobiles volés ou interdits d'accès",
    wrong: ["Les abonnés qui n'ont pas payé", "Les cellules saturées", "Les numéros surtaxés"],
    explanation: "Liste blanche = mobiles homologués. Liste grise = mobiles qui présentent des dysfonctionnements."
  },
  {
    question: "Que sait le réseau d'un mobile en veille (RRC Idle) ?",
    correct: "Seulement sa zone de localisation",
    wrong: ["La cellule exacte où il se trouve", "Sa position GPS", "Rien du tout"],
    explanation: "Pour le joindre, le réseau envoie un paging sur toutes les cellules de la zone."
  },
  {
    question: "Qu'est-ce que la voie balise ?",
    correct: "Un canal commun à toute la cellule, qui diffuse les infos du réseau",
    wrong: ["Un canal dédié et chiffré, réservé à un seul mobile", "Le tunnel GTP entre la passerelle serveuse et internet", "Le canal qui transporte la voix pendant un appel"],
    explanation: "Elle diffuse l'opérateur, la zone, la cellule, les voisines, les pagings… On l'utilise peu en montant pour éviter les collisions."
  },
  {
    question: "Pourquoi un mobile en bordure de deux cellules ne change-t-il pas sans arrêt de cellule ?",
    correct: "Il ne change que si la qualité de la nouvelle cellule dépasse un seuil",
    wrong: ["Le réseau lui interdit de changer de cellule en veille", "Il reste toujours sur la première cellule captée", "Il se connecte aux deux cellules en même temps"],
    explanation: "Ce mécanisme de seuil évite les basculements permanents."
  },
  {
    question: "Quel est l'avantage du mode RRC Inactive de la 5G ?",
    correct: "Le réseau joint le mobile sans paging large ni nouvelle authentification",
    wrong: ["Le mobile ne consomme plus aucune énergie en veille", "Le mobile garde un canal dédié réservé en permanence", "Le mobile devient invisible pour les IMSI catchers"],
    explanation: "Le réseau sait sur quel relais joindre le mobile, qui garde un jeton d'authentification : la connexion se rétablit plus vite."
  },
  {
    question: "Lors de l'authentification, que renvoie le mobile au réseau ?",
    correct: "SRES, un hachage calculé à partir de Ki et RAND",
    wrong: ["La clé Ki, envoyée en clair au réseau", "Le nombre RAND, renvoyé sans modification", "La clé de chiffrement Kc, pour vérification"],
    explanation: "Le réseau fait le même calcul. Si les valeurs sont identiques, le mobile est authentifié."
  },
  {
    question: "Les clés de chiffrement sont-elles transmises sur le réseau ?",
    correct: "Non, elles sont calculées des deux côtés à partir de Ki et RAND",
    wrong: ["Oui, en clair sur la voie balise de la cellule", "Oui, chiffrées avec la clé Ki de la carte SIM", "Oui, dans le message de paging envoyé au mobile"],
    explanation: "Elles ne peuvent donc pas être interceptées."
  },
  {
    question: "Entre quels éléments le chiffrement des communications mobiles est-il fait ?",
    correct: "Entre le téléphone et le relais radio (voire la passerelle serveuse)",
    wrong: ["De bout en bout, entre les téléphones des deux abonnés", "Uniquement dans le cœur de réseau de l'opérateur", "Entre la passerelle internet et le site consulté"],
    explanation: "Le réseau filaire de l'opérateur n'est pas chiffré : l'abonné utilise le plus souvent HTTPS."
  },
  {
    question: "Quelle technique de partage du canal radio utilise la 3G ?",
    correct: "Des codes d'étalement et d'embrouillage",
    wrong: ["Des symboles OFDM", "Une fréquence par communication", "Des intervalles de temps uniquement"],
    explanation: "2G : fréquence + intervalles de temps. 3G : codes. 4G/5G : OFDM (fréquences + temps)."
  },
  {
    question: "En 4G, combien de fois par seconde les ressources OFDM d'un mobile peuvent-elles changer ?",
    correct: "Jusqu'à 1 000 fois par seconde",
    wrong: ["Une fois par seconde", "Une fois par appel", "8 000 fois par seconde"],
    explanation: "Le réseau adapte en permanence les ressources temps/fréquence selon les besoins."
  },
  {
    question: "Quel canal logique sert au mobile à demander un canal dédié ?",
    correct: "Le RACH (accès aléatoire, sur le CCCH)",
    wrong: ["Le BCCH (informations de la cellule)", "Le PCCH (messages de paging)", "Le DTCH (données de l'utilisateur)"],
    explanation: "BCCH = informations de la cellule. PCCH = paging. DTCH = données utilisateur sur canal dédié."
  },
  {
    question: "Quels canaux nécessitent une authentification et sont chiffrés ?",
    correct: "Seulement les canaux dédiés (DCCH, DTCH)",
    wrong: ["Seulement les canaux communs", "Tous les canaux", "Aucun canal"],
    explanation: "Les canaux communs (voie balise) ne sont pas chiffrés et risquent des collisions en montant."
  },
  {
    question: "Qu'est-ce qu'un bearer ?",
    correct: "Une liaison logique entre le mobile et la passerelle internet",
    wrong: ["Un type d'antenne utilisé sur les relais 4G", "Une carte SIM virtuelle téléchargée par le mobile", "Le canal de la voie balise qui transporte le paging"],
    explanation: "Le bearer par défaut est sans QoS (best effort). Des bearers avec QoS peuvent être créés, par exemple pour un appel ToIP."
  },
  {
    question: "Que fait le mobile quand il entre dans une nouvelle zone de localisation ?",
    correct: "Il envoie une mise à jour de localisation (Location Update)",
    wrong: ["Rien : il attend qu'un appel arrive pour se signaler", "Il s'éteint puis se rallume pour s'enregistrer", "Il demande un nouvel IMSI à sa carte SIM"],
    explanation: "Il reçoit un nouveau TMSI, il est inscrit dans un nouveau registre des visiteurs et le registre des abonnés est mis à jour."
  },
  {
    question: "Pourquoi utilise-t-on le TMSI plutôt que l'IMSI sur la voie radio ?",
    correct: "Pour qu'un espion ne puisse pas relier l'identifiant à l'abonné",
    wrong: ["Parce que l'IMSI est trop long à transmettre par radio", "Pour accélérer l'établissement de la communication", "Parce que l'IMSI change à chaque nouvel appel"],
    explanation: "Le TMSI est provisoire, attribué dans une communication chiffrée. Il peut donc circuler en clair."
  },
  {
    question: "Dans quel ordre se déroule l'établissement d'une liaison data ?",
    correct: "Connexion radio RRC, puis attachement et authentification, puis session IP",
    wrong: ["Session IP, puis connexion radio, puis authentification", "Authentification, puis session IP, puis connexion radio", "Paging, puis session IP, puis authentification"],
    explanation: "RRC Connection Request/Setup/Complete, puis Attach Request + Authentication + Security Mode, puis Attach Accept et ESM (adresse IP, bearer)."
  },
  {
    question: "Qui décide d'un handover ?",
    correct: "Toujours le réseau",
    wrong: ["Toujours le mobile", "L'abonné, manuellement", "Le registre des abonnés"],
    explanation: "Conditions : la qualité passe sous un seuil, une voisine est meilleure, et elle a des canaux disponibles."
  },
  {
    question: "À quoi sert le Timing Advance (TA) ?",
    correct: "À faire émettre le mobile en avance selon sa distance au relais",
    wrong: ["À augmenter la puissance du mobile quand il s'éloigne", "À choisir l'opérateur le plus proche du mobile", "À chiffrer les données avant l'émission"],
    explanation: "Les trames arrivent ainsi au bon moment au relais, sans chevaucher celles des autres mobiles."
  },
  {
    question: "Quels sont les intérêts du contrôle de puissance (Power Control) ?",
    correct: "Économiser la batterie et réduire les interférences",
    wrong: ["Augmenter la portée de la voie balise", "Accélérer le paging", "Remplacer le handover"],
    explanation: "La voie balise, elle, n'a pas de contrôle de puissance : elle doit atteindre les limites de la cellule."
  },
  {
    question: "Que permettent le Massive MIMO et le beamforming ?",
    correct: "Diriger un faisceau vers chaque téléphone pour réutiliser la même fréquence",
    wrong: ["Agrandir les cellules jusqu'à 100 km de rayon", "Supprimer les antennes relais au profit des satellites", "Repasser la voix en mode circuit pour plus de fiabilité"],
    explanation: "On utilise des réseaux d'antennes, surtout en 5G."
  },
  {
    question: "Pourquoi utilise-t-on un tunnel GTP entre la passerelle serveuse et la passerelle internet ?",
    correct: "Pour que le mobile garde son adresse IP sans modifier les tables de routage",
    wrong: ["Pour chiffrer la voie radio entre le mobile et le relais", "Pour économiser la batterie du mobile en veille", "Pour authentifier l'abonné auprès du registre"],
    explanation: "Les tables de routage restent fixes. Seule l'extrémité du tunnel suit le mobile quand il change de passerelle serveuse."
  },
  {
    question: "Que signifie TEID ?",
    correct: "Tunnel Endpoint Identifier",
    wrong: ["Terminal End Point Identifier", "Temporary Equipment ID", "Traffic Encryption ID"],
    explanation: "C'est l'identifiant du tunnel GTP. La P-GW associe l'adresse IP du mobile au TEID."
  }
]);
