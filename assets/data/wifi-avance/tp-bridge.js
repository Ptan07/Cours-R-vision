/* TP pont Wi-Fi : interconnexion de deux sites (Ubiquiti NanoBeam, airOS) */
RC.registerQuiz("wifi-avance", "tp-bridge", [
  {
    question: "Quel est l'objectif du TP pont Wi-Fi ?",
    correct: "Relier deux sites distants pour que le site B accède aux VLAN du site A",
    wrong: ["Créer un SSID invité avec un portail captif web", "Remplacer le switch du site A par un point d'accès", "Authentifier les utilisateurs du site B avec RADIUS"],
    explanation: "Le pont doit se comporter « comme un fil » entre SW1 et SW2."
  },
  {
    question: "Que veut dire « le pont Wi-Fi doit se comporter comme un fil » ?",
    correct: "Il transporte les trames de niveau 2 de façon transparente, VLAN compris",
    wrong: ["Il doit obligatoirement être relié par un câble Ethernet", "Il route les paquets IP entre deux réseaux différents", "Il fait du NAT entre les adresses des deux sites"],
    explanation: "Les deux switchs se voient comme s'ils étaient reliés par un câble : un trunk peut passer à travers le pont."
  },
  {
    question: "Quel matériel est utilisé pour le pont ?",
    correct: "Des Ubiquiti NanoBeam 5AC (airOS)",
    wrong: ["Des UniFi UAP-AC-Lite", "Des routeurs Cisco", "Des répéteurs Wi-Fi d'intérieur"],
    explanation: "Ils sont prévus pour l'extérieur (vent, neige, humidité) et fonctionnent à 5 GHz."
  },
  {
    question: "Quelle distance ce modèle de pont peut-il couvrir, d'après le TP ?",
    correct: "Environ 10 km, avec plusieurs centaines de Mbit/s",
    wrong: ["Environ 100 m, comme un point d'accès d'intérieur", "Environ 1 000 km, grâce à sa parabole", "Environ 10 m, uniquement dans une même pièce"],
    explanation: "Il faut une visibilité directe entre les deux sites (relief, immeuble, poteau, ou un lac sans obstacle)."
  },
  {
    question: "Quelle condition est indispensable pour un pont Wi-Fi longue distance ?",
    correct: "Une visibilité directe entre les deux antennes",
    wrong: ["Un câble entre les deux sites", "Un serveur RADIUS sur chaque site", "Une fréquence de 2,4 GHz"],
    explanation: "Les ondes à 5 GHz traversent mal les obstacles. Le tableau de bord propose même un onglet Fresnel."
  },
  {
    question: "Quel intérêt économique a un pont radio entre deux sites ?",
    correct: "Quelques centaines d'euros, sans abonnement opérateur (VPN internet ou MPLS)",
    wrong: ["Il est gratuit car il n'a pas besoin d'électricité", "Il remplace l'accès internet des deux sites", "Il permet de supprimer les switchs des deux sites"],
    explanation: "On évite de payer un lien d'opérateur entre les deux sites."
  },
  {
    question: "Quelle est l'adresse IP par défaut d'un pont réinitialisé ?",
    correct: "192.168.1.20",
    wrong: ["192.168.1.1", "192.168.1.254", "10.0.0.1"],
    explanation: "On le réinitialise en appuyant une dizaine de secondes sur le bouton situé près des prises RJ45."
  },
  {
    question: "Pourquoi donne-t-on l'adresse 192.168.1.21 au pont du site B ?",
    correct: "Une fois le lien monté, les deux ponts seront sur le même réseau : évite un conflit d'IP",
    wrong: ["Parce que le site B utilise un autre sous-réseau IP que le site A", "Parce que l'adresse .20 est réservée au serveur DHCP du switch", "Pour que le pont du site B devienne la passerelle par défaut"],
    explanation: "Les deux ponts sortent d'usine avec 192.168.1.20. Une fois reliés, ils seraient en conflit."
  },
  {
    question: "Dans quel mode réseau configure-t-on les ponts ?",
    correct: "Pont (bridge)",
    wrong: ["Routeur", "SOHO avec NAT", "Point d'accès d'intérieur"],
    explanation: "En mode pont, l'équipement relaie les trames sans les router : c'est ce qui le rend transparent."
  },
  {
    question: "Comment configure-t-on l'extrémité A du pont ?",
    correct: "En point d'accès avec le mode PtP (point à point) activé",
    wrong: ["En station (client Wi-Fi) qui s'associe à B", "En répéteur, pour prolonger un autre réseau", "En mode moniteur, pour écouter le spectre"],
    explanation: "Elle sert un seul client : l'extrémité B."
  },
  {
    question: "Comment se comporte l'extrémité B du pont ?",
    correct: "Comme une station (client Wi-Fi) qui s'associe à A avec le bon SSID et la clé",
    wrong: ["Comme un second point d'accès indépendant de A", "Comme un serveur DHCP pour les PC du site B", "Comme un contrôleur qui gère le pont du site A"],
    explanation: "A = point d'accès PtP, B = station."
  },
  {
    question: "Quelle sécurité est utilisée pour la liaison point à point ?",
    correct: "WPA2 Personnel avec une clé partagée qui n'est pas celle par défaut",
    wrong: ["WPA2 Entreprise, avec un serveur RADIUS sur chaque site", "Aucune sécurité, car le faisceau est très directif", "WEP 64 bits, car les ponts sont anciens"],
    explanation: "Avec un SSID propre au binôme. Il n'y a que deux équipements : une clé partagée suffit."
  },
  {
    question: "Pourquoi règle-t-on la puissance d'émission au minimum (−4 dBm) en TP ?",
    correct: "Les ponts sont tout proches : on évite de saturer les récepteurs et de gêner les voisins",
    wrong: ["Pour augmenter le débit en réduisant les erreurs de modulation", "Parce que c'est la valeur imposée par la loi en extérieur", "Pour économiser la batterie intégrée des antennes"],
    explanation: "Sur 10 km, on augmenterait la puissance. En salle, quelques mètres suffisent."
  },
  {
    question: "Quelle largeur de canal utilise-t-on dans le TP ?",
    correct: "20 MHz",
    wrong: ["80 MHz", "160 MHz", "5 MHz"],
    explanation: "Chaque binôme a son canal attribué. Un canal étroit limite les interférences entre binômes."
  },
  {
    question: "À quoi servent les alias IP sur le bridge (ex. .251 sur le site A et .252 sur le site B, dans le VLAN 12) ?",
    correct: "À pouvoir pinguer le pont dans chaque VLAN pour diagnostiquer",
    wrong: ["À router le trafic entre le VLAN 12 et le VLAN 74", "À distribuer les adresses DHCP du site B", "À chiffrer le trafic qui passe par le pont"],
    explanation: "On vérifie ainsi, VLAN par VLAN, jusqu'où le trafic passe."
  },
  {
    question: "Sur le site A, quel équipement distribue les adresses DHCP des VLAN 1 et 12 ?",
    correct: "Le switch SW1",
    wrong: ["Le routeur R1", "Le pont BR_A", "Le PC PCAdmin"],
    explanation: "SW1 a des pools DHCP (ip dhcp pool VLAN1 et VLAN12) avec la passerelle 192.168.x.254, qui est R1."
  },
  {
    question: "Que fait la commande no ip routing sur SW1 ?",
    correct: "SW1 ne route pas : il reste un switch de niveau 2 avec des IP de gestion",
    wrong: ["Elle supprime toutes les adresses IP configurées sur le switch", "Elle désactive tous les VLAN créés sur le switch", "Elle bloque le serveur DHCP intégré au switch"],
    explanation: "On lui donne alors une passerelle de gestion avec ip default-gateway 192.168.1.254."
  },
  {
    question: "Quels VLAN doit transporter le lien entre SW1 et le pont (port e0/3) ?",
    correct: "1, 12 et 74 (trunk)",
    wrong: ["Seulement le VLAN 1 (access)", "Seulement le VLAN 12", "1 et 12, sans le 74"],
    explanation: "Le site B doit accéder à tous les VLAN du site A, dont le VLAN 74 des employés."
  },
  {
    question: "À quoi sert ip dhcp excluded-address 192.168.1.1 192.168.1.30 ?",
    correct: "À empêcher le DHCP de distribuer ces adresses, réservées aux IP fixes",
    wrong: ["À ne distribuer que ces adresses aux clients DHCP", "À bannir ces adresses du réseau du VLAN 1", "À créer un nouveau VLAN pour ces adresses"],
    explanation: "On y range les équipements à adresse fixe : PCAdmin (.1), les ponts (.20, .21)…"
  },
  {
    question: "Sur le routeur Alpine (Linux), que fait la ligne vlan-raw-device eth1 ?",
    correct: "Elle indique que eth1.12 est une sous-interface VLAN de eth1",
    wrong: ["Elle active le NAT sur la sortie de eth1", "Elle configure eth1 pour obtenir son adresse en DHCP", "Elle supprime le VLAN 1 non tagué de eth1"],
    explanation: "eth1 porte le VLAN 1 (non tagué) et eth1.12 le VLAN 12 (tagué) : c'est un routeur « on a stick »."
  },
  {
    question: "Quelle commande donne un prompt de type Cisco sur le routeur Linux ?",
    correct: "vtysh",
    wrong: ["enable", "cisco-shell", "iptables"],
    explanation: "vtysh est le shell de FRRouting : on y tape des commandes proches de celles de Cisco."
  },
  {
    question: "Le test de vitesse du pont donne environ 77 Mbit/s alors que la capacité affichée est de 131 Mbit/s. Quel pourcentage du débit de la couche 1 arrive à la couche 4 ?",
    correct: "Environ 60 %",
    wrong: ["Environ 100 %", "Environ 30 %", "Environ 170 %"],
    explanation: "77 / 131 ≈ 0,59. Le reste est perdu dans les en-têtes, les acquittements, les temps d'attente du protocole radio…"
  },
  {
    question: "Pourquoi le débit utile (couche 4) est-il toujours inférieur au débit physique (couche 1) ?",
    correct: "À cause des en-têtes, des acquittements et des temps d'accès au canal radio",
    wrong: ["Parce que le pont est mal configuré en mode pont", "Parce que le câble Ethernet entre le switch et le pont est trop long", "Parce que le chiffrement WPA2 divise toujours le débit par deux"],
    explanation: "Le débit physique est le débit brut de modulation, pas ce que l'application reçoit."
  },
  {
    question: "Dans la vue « chute d'eau » d'Airview, que représentent les trois axes ?",
    correct: "Fréquence en abscisse, temps en ordonnée, intensité en couleur",
    wrong: ["Temps en abscisse, fréquence en couleur, puissance en ordonnée", "Canal en abscisse, débit en ordonnée", "Distance en abscisse, signal en ordonnée"],
    explanation: "C'est un graphique 3D vu à plat. Les mesures récentes sont en bas, les plus anciennes en haut."
  },
  {
    question: "Dans la vue « chute d'eau », comment repère-t-on une émission radio ?",
    correct: "Par une couleur jaune ou rouge, et non par un pic",
    wrong: ["Par un pic qui monte vers le haut du graphique", "Par une zone noire, sans aucune couleur", "Par une ligne pointillée horizontale"],
    explanation: "Exemple du TP : une émission à 5 210 MHz de quelques MHz de large, vers −65 dBm."
  },
  {
    question: "Quel est l'avantage de la vue « chute d'eau » sur l'analyse spectrale instantanée ?",
    correct: "Elle garde la trace des émissions courtes, qui disparaissent de la vue instantanée",
    wrong: ["Elle mesure le débit de couche 4 de la liaison radio", "Elle est plus précise en fréquence que la vue instantanée", "Elle filtre automatiquement le bruit pour ne garder que le signal"],
    explanation: "Une émission impulsionnelle n'est visible qu'au moment où elle a lieu sur la trace instantanée."
  },
  {
    question: "Quel graphique d'Airview est le plus important pour choisir la fréquence ?",
    correct: "La chute d'eau du niveau de bruit, observée sur une longue durée",
    wrong: ["La trace instantanée de la densité spectrale", "Le test de vitesse intégré au pont", "La carte du lien avec la distance entre les sites"],
    explanation: "Le bruit change avec le temps et dégrade directement le débit, la latence et les pertes de paquets."
  },
  {
    question: "Quelle zone de fréquences le TP conseille-t-il, d'après l'exemple d'Airview ?",
    correct: "5 500 à 5 750 MHz, où le bruit est faible et stable (environ −100 dBm/MHz)",
    wrong: ["5 150 à 5 350 MHz, car c'est le début de la bande", "2 400 à 2 480 MHz, moins encombrée que le 5 GHz", "Toutes les fréquences se valent pour un pont"],
    explanation: "La bande 5 150 à 5 350 MHz est à éviter dans l'exemple, car le bruit peut y être très élevé."
  },
  {
    question: "Sur le tableau de bord du pont, on lit un signal de −32 dBm et un bruit de −88 dBm. Quel est le rapport signal/bruit ?",
    correct: "56 dB",
    wrong: ["120 dB", "−56 dB", "2,75 dB"],
    explanation: "SNR = signal − bruit = −32 − (−88) = 56 dB : excellent, d'où une modulation élevée (256QAM)."
  },
  {
    question: "Quelle commande lance iperf3 en serveur sur la machine de mesure ?",
    correct: "iperf3 -s",
    wrong: ["iperf3 -c", "iperf3 -u", "iperf3 -R"],
    explanation: "Puis, sur l'autre machine : iperf3 -c <adresse du serveur>."
  },
  {
    question: "Quelle option d'iperf3 mesure le sens inverse (le serveur envoie vers le client) ?",
    correct: "-R",
    wrong: ["-s", "-b", "-t"],
    explanation: "Sans option : le client envoie (débit montant). Avec -R : le serveur envoie (débit descendant)."
  },
  {
    question: "Comment mesurer la gigue avec iperf3 pour un flux UDP à 100 kbit/s ?",
    correct: "iperf3 -c <serveur> -u -b 100k",
    wrong: ["iperf3 -c <serveur> -R", "iperf3 -s -b 100k", "iperf3 -c <serveur> -t 100"],
    explanation: "-u : UDP, -b 100k : débit visé. Le rapport UDP donne la gigue (jitter) et le taux de pertes."
  },
  {
    question: "Depuis PC2 dans le VLAN 74 du site B, que doit-on pouvoir pinguer ?",
    correct: "S2, les deux ponts et 192.168.122.1",
    wrong: ["Seulement S2", "Seulement le pont B", "Rien, le VLAN 74 ne traverse pas le pont"],
    explanation: "Le VLAN 74 traverse le pont : on vérifie chaque saut jusqu'au réseau 192.168.122.0/24 du site A. Dans les VLAN 1 et 12, on teste aussi S1 et R1."
  }
]);
