/* TP 802.1X NAC : UniFi, VLAN dynamiques, NPS, option 43, iptables */
RC.registerQuiz("wifi-avance", "tp-nac", [
  {
    question: "Dans le TP, quel VLAN reçoit jean (groupe Employés) ?",
    correct: "Le VLAN 10",
    wrong: ["Le VLAN 11", "Le VLAN 100", "Le VLAN 1"],
    explanation: "jean (Employés) → VLAN 10 (192.168.10.0/24). paul (Guest) → VLAN 11 (192.168.11.0/24). Le VLAN 100 est celui des serveurs."
  },
  {
    question: "Dans quel VLAN se trouve le contrôleur UniFi ?",
    correct: "Le VLAN 100 (Serveur)",
    wrong: ["Le VLAN 1", "Le VLAN 10", "Le VLAN 11"],
    explanation: "Il faut donc lui donner une adresse en 192.168.100.0/24 : 192.168.100.128 (et non 192.168.1.128 comme sur le schéma : c'était le piège de l'étape 0)."
  },
  {
    question: "Comment accède-t-on à l'interface du contrôleur UniFi ?",
    correct: "https://192.168.100.128:8443",
    wrong: ["http://192.168.100.128:80", "https://192.168.100.128:1812", "ssh 192.168.100.128"],
    explanation: "Le contrôleur UniFi écoute en HTTPS sur le port 8443."
  },
  {
    question: "Comment doit être configuré le port du switch qui va vers le point d'accès ?",
    correct: "En trunk 802.1Q, VLAN natif 1, VLAN autorisés 1, 10 et 11",
    wrong: ["En access dans le VLAN 10 des employés", "En access dans le VLAN 100 du contrôleur", "En trunk qui ne transporte que le VLAN 100"],
    explanation: "L'AP est géré sur le VLAN natif (1, non tagué) et doit transporter les VLAN 10 et 11 des clients Wi-Fi."
  },
  {
    question: "Pourquoi le port vers l'AP n'a-t-il pas besoin du VLAN 100 ?",
    correct: "Aucun client Wi-Fi n'y est placé ; l'AP joint le contrôleur via le routeur",
    wrong: ["Parce que le VLAN 100 ne peut pas passer sur un trunk", "Parce que l'AP n'a jamais besoin de joindre le contrôleur", "Parce que le VLAN 100 est déjà le VLAN natif du trunk"],
    explanation: "Les clients sont dans 10 ou 11, et l'AP lui-même est dans le VLAN 1. Le routeur R-1 assure la communication vers le VLAN 100."
  },
  {
    question: "Quelle commande Cisco limite les VLAN transportés par un trunk ?",
    correct: "switchport trunk allowed vlan 1,10,11",
    wrong: ["switchport access vlan 1,10,11", "vlan allowed 1,10,11", "switchport mode vlan 1,10,11"],
    explanation: "Avec switchport trunk encapsulation dot1q et switchport mode trunk avant."
  },
  {
    question: "Quelles commandes vérifient les VLAN et les trunks sur le switch Cisco ?",
    correct: "show vlan brief et show interfaces trunk",
    wrong: ["show ip route et show arp", "show running-vlan et show ports", "ping vlan et trace trunk"],
    explanation: "show vlan brief liste les VLAN et leurs ports access. show interfaces trunk montre les trunks et les VLAN autorisés."
  },
  {
    question: "Sur le routeur Linux R-1, comment crée-t-on la sous-interface du VLAN 10 ?",
    correct: "ip link add link eth1 name eth1.10 type vlan id 10",
    wrong: ["ip addr add vlan 10 dev eth1 type trunk", "vconfig eth1 trunk 10 name eth1.10", "ip route add vlan 10 via eth1 dev eth1.10"],
    explanation: "Puis on lui donne une adresse (ip addr add 192.168.10.1/24 dev eth1.10) et on l'active (ip link set eth1.10 up)."
  },
  {
    question: "Quelle commande transforme une machine Linux en routeur ?",
    correct: "sysctl -w net.ipv4.ip_forward=1",
    wrong: ["iptables -t nat -A POSTROUTING -j MASQUERADE", "ip link set eth0 up", "systemctl start routing"],
    explanation: "Elle active le routage des paquets entre les interfaces. Le MASQUERADE, lui, fait le NAT vers internet."
  },
  {
    question: "À quoi sert iptables -t nat -A POSTROUTING -o eth0 -j MASQUERADE ?",
    correct: "À faire du NAT : les réseaux internes sortent avec l'adresse de eth0",
    wrong: ["À bloquer tout le trafic qui sort par l'interface eth0", "À activer le routage entre les VLAN internes du routeur", "À rediriger le port 8443 vers le contrôleur UniFi"],
    explanation: "Les VLAN privés (10, 11, 100) peuvent ainsi aller sur internet derrière l'adresse de l'interface externe."
  },
  {
    question: "Comment rendre la configuration réseau de R-1 permanente après un redémarrage ?",
    correct: "En l'écrivant dans /etc/network/interfaces",
    wrong: ["En tapant write memory", "Elle est toujours permanente", "En redémarrant le service ssh"],
    explanation: "Les commandes ip et sysctl tapées à la main sont perdues au redémarrage."
  },
  {
    question: "Comment réinitialiser physiquement le point d'accès UniFi ?",
    correct: "Appuyer environ 10 secondes sur le bouton reset (la LED clignote)",
    wrong: ["Débrancher le câble réseau pendant une minute entière", "Appuyer une seule seconde sur le bouton reset", "Le supprimer de la liste des appareils du contrôleur"],
    explanation: "Méthode SSH possible : se connecter (ubnt/ubnt par défaut) puis taper set-default."
  },
  {
    question: "Quels sont les identifiants SSH par défaut d'un AP UniFi réinitialisé ?",
    correct: "ubnt / ubnt",
    wrong: ["admin / admin", "root / root", "admin / Pa$$word"],
    explanation: "Après une adoption, ce sont les identifiants du site du contrôleur qui s'appliquent."
  },
  {
    question: "Après réinitialisation, comment l'AP obtient-il son adresse IP ?",
    correct: "Par DHCP, sur son VLAN natif (VLAN 1)",
    wrong: ["Il garde une IP fixe de 192.168.100.128", "Par le serveur RADIUS", "Il n'a pas besoin d'adresse IP"],
    explanation: "C'est pour ça que l'option 43 doit être envoyée par le serveur DHCP du VLAN 1."
  },
  {
    question: "À quoi sert l'option DHCP 43 dans ce TP ?",
    correct: "À donner au point d'accès l'adresse du contrôleur UniFi",
    wrong: ["À donner le serveur DNS aux clients Wi-Fi", "À attribuer le VLAN des utilisateurs", "À donner l'adresse du serveur RADIUS"],
    explanation: "Le contrôleur est dans un autre réseau (VLAN 100) : l'AP ne peut pas le découvrir tout seul par broadcast."
  },
  {
    question: "Quelle valeur hexadécimale correspond à l'adresse 192.168.100.128 ?",
    correct: "C0 A8 64 80",
    wrong: ["C0 A8 0A 80", "C0 A8 64 128", "192 168 100 128"],
    explanation: "192 = C0, 168 = A8, 100 = 64, 128 = 80. Chaque octet de l'adresse devient deux chiffres hexadécimaux."
  },
  {
    question: "Dans la valeur option 43 hex 0104.C0A8.6480, que signifient 01 et 04 ?",
    correct: "01 = type (adresse du contrôleur), 04 = longueur de 4 octets",
    wrong: ["01 = VLAN 1 du point d'accès, 04 = nombre de points d'accès", "01 = version du protocole, 04 = adresse en IPv4", "01 = numéro de port, 04 = durée du bail en heures"],
    explanation: "Format TLV : type, longueur, valeur. Ici la valeur est l'adresse IP sur 4 octets."
  },
  {
    question: "Si l'option 43 ne fonctionne pas, quelle commande lancer en SSH sur l'AP ?",
    correct: "set-inform http://192.168.100.128:8080/inform",
    wrong: ["set-default http://192.168.100.128", "set-controller https://192.168.100.128:8443", "dhclient -r"],
    explanation: "L'AP contacte le contrôleur sur le port 8080 (inform). Il apparaît alors en attente d'adoption."
  },
  {
    question: "Que faut-il faire quand l'AP apparaît « en attente d'adoption » dans le contrôleur ?",
    correct: "Cliquer sur Adopter",
    wrong: ["Le réinitialiser à nouveau", "Changer son VLAN natif", "Redémarrer le serveur NPS"],
    explanation: "Le contrôleur prend alors la main sur l'AP et lui envoie sa configuration (SSID, profil RADIUS…)."
  },
  {
    question: "Dans le profil RADIUS d'UniFi, quelle option faut-il activer pour l'attribution des VLAN ?",
    correct: "« VLAN attribué par RADIUS » (VLAN support)",
    wrong: ["« Isolation des invités » (Guest isolation)", "« Band steering » (choix automatique de bande)", "« Hotspot 2.0 » (connexion automatique)"],
    explanation: "Sans elle, l'AP ignore les attributs Tunnel-* renvoyés par NPS et tout le monde reste dans le même réseau."
  },
  {
    question: "Quels réseaux crée-t-on dans UniFi pour les VLAN 10 et 11 ?",
    correct: "Des réseaux de type « VLAN only » (passerelle tierce)",
    wrong: ["Des réseaux « Corporate » avec DHCP UniFi", "Des réseaux invités avec portail", "Aucun, le VLAN est implicite"],
    explanation: "Le routage et le DHCP sont faits ailleurs (R-1 et le switch) : UniFi doit seulement connaître les VLAN."
  },
  {
    question: "Quelle sécurité choisir pour le SSID entrepriseXXX ?",
    correct: "WPA2 Entreprise avec le profil RADIUS",
    wrong: ["WPA2 Personnel avec une clé", "Réseau ouvert", "WEP"],
    explanation: "C'est ce qui active 802.1X : chaque utilisateur se connecte avec son propre compte."
  },
  {
    question: "Qui envoie les requêtes RADIUS au serveur NPS ?",
    correct: "Le point d'accès",
    wrong: ["Le contrôleur UniFi", "Le téléphone de l'utilisateur", "Le switch sw1"],
    explanation: "C'est donc l'IP de l'AP (ou celle du NAT par lequel il sort) qu'il faut déclarer comme client RADIUS, pas celle du contrôleur."
  },
  {
    question: "Pourquoi déclare-t-on une plage (ex. 10.102.74.0/24) comme client RADIUS sur NPS ?",
    correct: "Les requêtes passent par deux NAT : NPS voit l'IP du NAT, pas celle de l'AP",
    wrong: ["Parce que NPS n'accepte jamais une adresse IP unique", "Pour autoriser tous les utilisateurs Wi-Fi à se connecter", "Pour que le serveur DHCP du VLAN 1 fonctionne"],
    explanation: "En cas de doute, on lit l'adresse source dans l'Observateur d'événements de NPS."
  },
  {
    question: "Quels réglages mettre sur le téléphone pour se connecter au SSID entrepriseXXX ?",
    correct: "EAP : PEAP, phase 2 : MSCHAPv2, certificat CA : ne pas valider",
    wrong: ["EAP : TLS, sans identifiant ni mot de passe", "WPA2-PSK avec la clé Secret123 du profil RADIUS", "EAP : PWD, avec certificat obligatoire sur le client"],
    explanation: "« Ne pas valider » est accepté en TP avec un certificat auto-signé. En production, il faut valider le certificat du serveur."
  },
  {
    question: "Quelle stratégie NPS donne le VLAN 11 à paul ?",
    correct: "Condition « Groupes Windows = Guest » et Tunnel-Pvt-Group-ID = 11",
    wrong: ["Condition « Nom d'utilisateur = paul » et Filter-Id = 11", "Condition « Adresse IP = 192.168.11.100 »", "Aucune : le VLAN se choisit sur le téléphone"],
    explanation: "Une stratégie par groupe, avec Tunnel-Type = VLAN, Tunnel-Medium-Type = 802 et Tunnel-Pvt-Group-ID = 11."
  },
  {
    question: "Dans quelle chaîne iptables filtre-t-on le trafic qui traverse le routeur entre deux VLAN ?",
    correct: "FORWARD",
    wrong: ["INPUT", "OUTPUT", "POSTROUTING"],
    explanation: "FORWARD = trafic qui traverse le routeur. INPUT = trafic destiné au routeur lui-même."
  },
  {
    question: "Quelle règle empêche les invités (VLAN 11) de joindre le VLAN 10 ?",
    correct: "iptables -A FORWARD -i eth1.11 -d 192.168.10.0/24 -j DROP",
    wrong: ["iptables -A INPUT -i eth1.10 -d 192.168.11.0/24 -j ACCEPT", "iptables -t nat -A FORWARD -i eth1.11 -j DROP", "iptables -A FORWARD -o eth1.11 -j MASQUERADE"],
    explanation: "On fait pareil avec -d 192.168.100.0/24 pour protéger le VLAN des serveurs."
  },
  {
    question: "Pourquoi ajouter d'abord la règle -m state --state ESTABLISHED,RELATED -j ACCEPT ?",
    correct: "Pour laisser passer les réponses des connexions déjà ouvertes",
    wrong: ["Pour bloquer toutes les nouvelles connexions entrantes", "Pour activer le NAT sur l'interface de sortie eth0", "Pour enregistrer les règles sur le disque du routeur"],
    explanation: "Les règles sont lues dans l'ordre. Les réponses légitimes passent ainsi avant les règles DROP."
  },
  {
    question: "Comment sauvegarder les règles iptables pour qu'elles survivent au redémarrage ?",
    correct: "iptables-save > /etc/iptables/rules.v4 (paquet iptables-persistent)",
    wrong: ["iptables -L -v -n (affichage avec les compteurs)", "iptables --commit (validation des règles en cours)", "Rien : les règles sont sauvegardées automatiquement"],
    explanation: "iptables -L -v -n sert seulement à afficher les règles et leurs compteurs."
  },
  {
    question: "Depuis PCGuest, quels tests montrent que l'isolation fonctionne ?",
    correct: "Pings vers le VLAN 10 et le contrôleur en échec, ping vers 8.8.8.8 qui répond",
    wrong: ["Tous les pings échouent, y compris vers internet", "Tous les pings répondent, vers tous les VLAN", "Seul le ping vers le contrôleur UniFi répond"],
    explanation: "Les invités gardent internet, mais n'accèdent ni aux employés ni aux serveurs. Depuis PCEmploye, tout doit passer."
  },
  {
    question: "Comment prouver que jean et paul sont dans le bon VLAN ?",
    correct: "Onglet Clients d'UniFi, événements 6272 de NPS et baux DHCP sur R-1",
    wrong: ["En regardant la couleur de la LED du point d'accès", "Avec la commande show ip route sur le switch sw1", "En redémarrant le contrôleur et en relisant ses journaux"],
    explanation: "jean doit avoir une adresse en 192.168.10.x, paul en 192.168.11.x."
  }
]);
