/* Fiche de cours expliquée : Wi-Fi avancé (802.1X, RADIUS, NPS, TP NAC UniFi, TP pont Wi-Fi).
 *
 * Blocs possibles (rendus par assets/js/pages/cours.js) :
 *   { type: "p", text }                 paragraphe
 *   { type: "list", items }             liste à puces
 *   { type: "steps", items }            liste numérotée
 *   { type: "table", head, rows }       tableau
 *   { type: "code", titre, code }       commandes
 *   { type: "retenir", items }          encadré « À retenir »
 *   { type: "attention", text }         encadré « Attention »
 *   { type: "sequence", acteurs, messages: [{ de, a, texte }] }  échange entre acteurs
 * Mise en forme dans les textes : **gras** et `code`.
 */
RC.registerCours("wifi-avance", {
  intro: "Tout ce qu'il faut savoir pour le module : le principe de 802.1X, EAP et RADIUS, la configuration de NPS, puis les deux TP (Wi-Fi d'entreprise avec VLAN dynamiques, et pont Wi-Fi entre deux sites). Chaque partie se termine par un encadré « À retenir » et un lien vers le QCM correspondant.",
  sections: [
    {
      id: "vue",
      titre: "Vue d'ensemble",
      blocs: [
        { type: "p", text: "Le module traite d'un problème simple : **comment ouvrir un réseau Wi-Fi d'entreprise sans l'ouvrir à n'importe qui**, et comment relier deux sites sans passer par un opérateur." },
        { type: "table", head: ["Document", "Ce qu'il faut en retenir"], rows: [
          ["Ressource 802.1X", "Le principe de l'authentification par port (802.1X), les protocoles EAP et RADIUS, la configuration du serveur NPS sous Windows Server et les outils de diagnostic."],
          ["TP 802.1X NAC", "Un seul SSID « entrepriseXXX » avec WPA2 Entreprise : jean (Employés) arrive dans le VLAN 10, paul (Guest) dans le VLAN 11. Contrôleur UniFi, option DHCP 43, NPS, isolation des invités avec iptables."],
          ["TP pont Wi-Fi", "Relier un site distant au site principal avec deux antennes NanoBeam en mode pont, de façon transparente pour les VLAN. Mesures de débit, analyse du spectre (Airview) et iperf3."]
        ] },
        { type: "retenir", items: [
          "NAC = Network Access Control : on contrôle **qui** a le droit d'entrer sur le réseau, et **où** on le place (quel VLAN).",
          "802.1X fait l'authentification, les VLAN font la séparation, le routeur (iptables) fait le filtrage entre VLAN."
        ] }
      ]
    },
    {
      id: "8021x",
      titre: "802.1X : le contrôle d'accès par port",
      quiz: "cours-8021x",
      blocs: [
        { type: "p", text: "802.1X (et non « 802.11X ») est une norme IEEE qui définit le **contrôle d'accès au réseau basé sur les ports**. Un « port », c'est une prise de switch en filaire, ou une association à un point d'accès en Wi-Fi." },
        { type: "p", text: "Tant que l'appareil n'est pas authentifié, le port est fermé : **seuls les messages d'authentification passent**, relayés par le point d'accès vers le serveur. Une fois l'appareil authentifié, le port s'ouvre et tout son trafic passe." },
        { type: "table", head: ["Acteur", "Rôle", "Dans le TP"], rows: [
          ["**Supplicant**", "L'appareil qui demande l'accès et doit prouver son identité", "Le téléphone ou le PC de jean ou de paul"],
          ["**Authentificateur** (NAS)", "L'équipement qui contrôle le port, relaie l'authentification et applique la décision", "Le point d'accès UniFi (UAP-AC-Lite)"],
          ["**Serveur d'authentification**", "Vérifie l'identité et décide (accès, VLAN)", "Le serveur RADIUS NPS sur Windows Server"]
        ] },
        { type: "attention", text: "Ici, **NAS = Network Access Server** (l'équipement d'accès), et non un disque réseau. Le point d'accès est le NAS, pas le contrôleur UniFi." },
        { type: "retenir", items: [
          "802.1X = authentification par port. 802.1Q = VLAN. 802.11 = Wi-Fi.",
          "Trois acteurs : supplicant (client), authentificateur ou NAS (point d'accès), serveur d'authentification (RADIUS).",
          "Avant l'authentification, seul le trafic d'authentification passe."
        ] }
      ]
    },
    {
      id: "eap-radius",
      titre: "EAP, EAPOL et RADIUS",
      quiz: "cours-8021x",
      blocs: [
        { type: "p", text: "**EAP** (Extensible Authentication Protocol) est le « langage » de l'authentification. Il définit le format des messages entre le client et le serveur. Mais ces messages voyagent dans deux enveloppes différentes :" },
        { type: "list", items: [
          "Entre le client et le point d'accès : **EAPOL** (EAP over LAN). Le client n'a pas encore d'adresse IP, donc EAP est transporté directement dans des trames de niveau 2.",
          "Entre le point d'accès et le serveur : **RADIUS**, sur UDP. Le point d'accès réencapsule les messages EAP dans des paquets RADIUS.",
          "Le point d'accès est donc un **intermédiaire de confiance** qui traduit : il ne vérifie pas lui-même le mot de passe."
        ] },
        { type: "sequence", acteurs: ["Client (supplicant)", "Point d'accès (NAS)", "Serveur NPS (RADIUS)"], messages: [
          { de: 0, a: 1, texte: "Association au SSID entrepriseXXX" },
          { de: 1, a: 0, texte: "EAP-Request / Identity (EAPOL)" },
          { de: 0, a: 1, texte: "EAP-Response / Identity : « jean »" },
          { de: 1, a: 2, texte: "RADIUS Access-Request (contient l'EAP)" },
          { de: 2, a: 1, texte: "Access-Challenge : début de PEAP, certificat du serveur" },
          { de: 1, a: 0, texte: "Le challenge EAP est relayé au client" },
          { de: 0, a: 2, texte: "Plusieurs allers-retours : tunnel TLS puis MSCHAPv2 (identifiant et mot de passe)" },
          { de: 2, a: 1, texte: "Access-Accept + attributs VLAN (Tunnel-Pvt-Group-ID = 10)" },
          { de: 1, a: 0, texte: "EAP-Success, puis échange de clés WPA2 (4-way handshake)" },
          { de: 0, a: 1, texte: "Le port s'ouvre : DHCP dans le VLAN 10, puis trafic normal" }
        ] },
        { type: "table", head: ["Message RADIUS", "Envoyé par", "Signification"], rows: [
          ["Access-Request", "Le NAS (point d'accès)", "« Voici ce que dit le client, est-ce qu'il a le droit ? »"],
          ["Access-Challenge", "Le serveur", "« Il me faut plus d'informations » : nouvel échange EAP"],
          ["Access-Accept", "Le serveur", "Accès accordé, avec les attributs (VLAN…)"],
          ["Access-Reject", "Le serveur", "Accès refusé"]
        ] },
        { type: "p", text: "**RADIUS** (Remote Authentication Dial-In User Service) est un protocole **AAA** : Authentification (qui es-tu ?), Autorisation (à quoi as-tu droit, par exemple quel VLAN ?), Accounting (traçabilité de la session). Exemples de serveurs : FreeRADIUS, Windows NPS." },
        { type: "table", head: ["Élément", "Valeur"], rows: [
          ["Port d'authentification", "**UDP 1812**"],
          ["Port d'accounting", "**UDP 1813**"],
          ["Secret partagé", "Mot de passe entre le NAS et le serveur. Il doit être **identique** dans UniFi et dans NPS."]
        ] },
        { type: "table", head: ["Méthode EAP", "Comment le client prouve son identité", "Certificats"], rows: [
          ["**PEAP-MSCHAPv2** (TP)", "Identifiant et mot de passe, protégés dans un tunnel TLS", "Seulement côté serveur"],
          ["EAP-TLS", "Un certificat propre à chaque client", "Serveur et chaque client"]
        ] },
        { type: "retenir", items: [
          "EAP = le format des messages. EAPOL = EAP sur le lien local. RADIUS = transport entre le NAS et le serveur.",
          "RADIUS : UDP 1812 (authentification) et 1813 (accounting), secret partagé identique des deux côtés.",
          "Séquence : Access-Request → Access-Challenge (plusieurs) → Access-Accept ou Access-Reject.",
          "PEAP a besoin d'un certificat sur le serveur pour créer le tunnel TLS."
        ] }
      ]
    },
    {
      id: "wpa2",
      titre: "WPA2 Personnel ou WPA2 Entreprise",
      quiz: "cours-8021x",
      blocs: [
        { type: "table", head: ["", "WPA2 Personnel (PSK)", "WPA2 Entreprise (802.1X)"], rows: [
          ["Authentification", "Une même clé pour tout le monde", "Un compte par utilisateur"],
          ["Serveur nécessaire", "Aucun", "Un serveur RADIUS (NPS, FreeRADIUS)"],
          ["Si quelqu'un part", "Il faut changer la clé de tout le monde", "On désactive seulement son compte"],
          ["VLAN par utilisateur", "Non", "Oui, renvoyé par RADIUS"],
          ["Utilisé dans", "Le pont Wi-Fi (2 équipements seulement)", "Le Wi-Fi d'entreprise du TP NAC"]
        ] },
        { type: "retenir", items: [
          "Tout point d'accès configuré en WPA Entreprise devient un authentificateur 802.1X.",
          "WPA2 Personnel suffit pour un lien entre deux équipements (le pont). WPA2 Entreprise sert quand il y a beaucoup d'utilisateurs."
        ] }
      ]
    },
    {
      id: "vlan-dynamique",
      titre: "VLAN dynamique : un seul SSID, un VLAN par groupe",
      quiz: "cours-8021x",
      blocs: [
        { type: "p", text: "L'objectif des TP : **un seul SSID pour toute l'entreprise**, et chaque utilisateur est placé automatiquement dans le VLAN de son groupe. C'est le serveur RADIUS qui choisit le VLAN, et le point d'accès qui l'applique." },
        { type: "steps", items: [
          "L'utilisateur se connecte au SSID avec son compte (ex. jean).",
          "NPS trouve la stratégie qui correspond à son groupe (Employés).",
          "Dans l'Access-Accept, NPS ajoute trois attributs qui désignent le VLAN 10.",
          "Le point d'accès place le client dans le VLAN 10 (il tague son trafic avec 10 vers le switch).",
          "Le client fait une demande DHCP et reçoit une adresse du VLAN 10 (192.168.10.x)."
        ] },
        { type: "table", head: ["Attribut RADIUS", "Valeur", "Rôle"], rows: [
          ["Tunnel-Type", "Virtual LANs (VLAN)", "« Ce tunnel est un VLAN »"],
          ["Tunnel-Medium-Type", "802", "Média IEEE 802 (dont Ethernet)"],
          ["**Tunnel-Pvt-Group-ID**", "Le numéro du VLAN, en chaîne (ex. 10)", "Le VLAN attribué"]
        ] },
        { type: "attention", text: "Il faut aussi activer **« VLAN attribué par RADIUS »** dans le profil RADIUS d'UniFi, prévoir un **DHCP dans chaque VLAN** et transporter ces VLAN sur le **trunk** vers le point d'accès. Sinon le client est authentifié mais n'obtient pas d'adresse." },
        { type: "retenir", items: [
          "Le VLAN est choisi par le serveur RADIUS, jamais par le client.",
          "Les trois attributs vont ensemble : Tunnel-Type = VLAN, Tunnel-Medium-Type = 802, Tunnel-Pvt-Group-ID = n° du VLAN."
        ] }
      ]
    },
    {
      id: "nps",
      titre: "NPS sous Windows Server",
      quiz: "cours-nps",
      blocs: [
        { type: "p", text: "**NPS** (Network Policy Server) est le serveur RADIUS de Windows Server. Voici les étapes de la ressource, dans l'ordre :" },
        { type: "steps", items: [
          "Ajouter les rôles **Services de certificats Active Directory** (AD CS) et **Services de stratégie et d'accès réseau** (NPS).",
          "Configurer l'autorité de certification : **autonome, de type racine**, RSA 2048 bits, SHA256, noms par défaut, validité de 5 ans. Elle fournit le certificat dont PEAP a besoin.",
          "Créer les groupes (Employés, Atelier ou Guest) et les utilisateurs dans l'annuaire (Utilisateurs et ordinateurs Active Directory, ou lusrmgr.msc sur un serveur autonome).",
          "Déclarer le **client RADIUS** (le NAS) : son adresse IP et le secret partagé.",
          "Lancer l'assistant **Configurer 802.1X** : « Connexions sans fil sécurisées », méthode **Microsoft : PEAP**, groupe d'utilisateurs, puis « Configurer les contrôles du trafic » pour les attributs VLAN.",
          "Vérifier les stratégies dans **Stratégies → Stratégies réseau**, et leur ordre de traitement.",
          "Ouvrir le pare-feu en entrée : **UDP 1812 et 1813**."
        ] },
        { type: "table", head: ["Réglage de la stratégie", "Stratégie « Employes »", "Stratégie « Guest »"], rows: [
          ["Condition", "Groupes Windows = Employes", "Groupes Windows = Guest"],
          ["Accès", "Accordé", "Accordé"],
          ["Authentification", "PEAP (MS-CHAP v2)", "PEAP (MS-CHAP v2)"],
          ["Tunnel-Type", "Virtual LANs (VLAN)", "Virtual LANs (VLAN)"],
          ["Tunnel-Medium-Type", "802", "802"],
          ["Tunnel-Pvt-Group-ID", "10", "11"]
        ] },
        { type: "code", titre: "Certificat auto-signé pour PEAP (sans domaine), en PowerShell administrateur", code: "New-SelfSignedCertificate -DnsName \"nps.local\" -CertStoreLocation cert:\\LocalMachine\\My" },
        { type: "attention", text: "NPS applique la **première** stratégie dont les conditions correspondent. Les stratégies par défaut refusent l'accès : place tes stratégies en tête (ordre de traitement 1, 2…)." },
        { type: "retenir", items: [
          "Client RADIUS (dans NPS) = l'équipement qui interroge le serveur (le NAS), pas l'utilisateur.",
          "Une stratégie par groupe, chacune avec son VLAN.",
          "Les attributs Tunnel-* se règlent dans Paramètres → Attributs RADIUS → Standard."
        ] }
      ]
    },
    {
      id: "diagnostic",
      titre: "Diagnostiquer une authentification",
      quiz: "cours-nps",
      blocs: [
        { type: "p", text: "Trois outils, du plus simple au plus détaillé :" },
        { type: "list", items: [
          "**Observateur d'événements** (sur le serveur) : Journaux Windows → Sécurité, filtré avec Source = Microsoft Windows Security Auditing et Catégorie = Serveur NPS. Rafraîchir avec F5.",
          "**tcpdump** (sur le point d'accès) : voir les paquets RADIUS échangés avec le serveur.",
          "**Wireshark** : capture directe depuis GNS3 en cliquant sur un lien, avec le filtre `radius`."
        ] },
        { type: "table", head: ["Événement NPS", "Signification"], rows: [
          ["**6272**", "Accès accordé (succès de l'audit)"],
          ["**6273**", "Accès refusé (échec). La raison exacte est dans l'onglet Détails (ReasonCode)."],
          ["6273, ReasonCode 66", "La méthode d'authentification utilisée n'est pas activée dans la stratégie (ex. PEAP non coché)."]
        ] },
        { type: "code", titre: "Sur le point d'accès : voir les échanges RADIUS", code: "tcpdump -npi br0 port 1812 -vvv\n# -n : pas de résolution de noms\n# -p : pas de mode promiscuité\n# -i br0 : interface pont de l'AP\n# -vvv : très détaillé" },
        { type: "table", head: ["Symptôme", "Cause probable"], rows: [
          ["Aucune requête n'arrive sur NPS, ou elle est ignorée", "AP non déclaré comme client RADIUS (mauvaise IP, NAT), pare-feu UDP 1812 fermé, problème de routage"],
          ["Événement 6273", "Mauvais mot de passe, utilisateur hors du groupe, méthode non activée, mauvaise stratégie en premier"],
          ["Authentifié (6272) mais pas d'adresse IP", "VLAN absent du trunk vers l'AP, « VLAN attribué par RADIUS » désactivé, pas de DHCP dans le VLAN"],
          ["Le client refuse le serveur", "Certificat non validé : en TP, régler « Ne pas valider » le certificat CA"]
        ] },
        { type: "retenir", items: [
          "6272 = accordé, 6273 = refusé : toujours lire l'onglet Détails.",
          "On remonte la chaîne : le client parle-t-il à l'AP ? l'AP parle-t-il à NPS ? NPS accepte-t-il ? le client a-t-il une IP ?"
        ] }
      ]
    },
    {
      id: "nac-archi",
      titre: "TP NAC : l'architecture",
      quiz: "tp-nac",
      blocs: [
        { type: "p", text: "Un routeur Linux **R-1** relie le labo à internet (via NAT1). Un switch Cisco **sw1** distribue les VLAN. Le contrôleur **UniFi** est dans le VLAN des serveurs, le point d'accès est relié en trunk. Le serveur NPS est sur le PC de l'IUT (réseau 10.102.74.0/24)." },
        { type: "table", head: ["VLAN", "Nom", "Réseau", "Contenu"], rows: [
          ["1 (natif)", "Internet / gestion", "réseau du VLAN 1", "PCAdmin, gestion du point d'accès"],
          ["10", "Employés", "192.168.10.0/24", "PCEmploye, clients Wi-Fi du groupe Employés (jean)"],
          ["11", "Guest", "192.168.11.0/24", "PCGuest, clients Wi-Fi du groupe Guest (paul)"],
          ["100", "Serveur", "192.168.100.0/24", "Contrôleur UniFi (192.168.100.128)"]
        ] },
        { type: "table", head: ["Port de sw1", "Mode", "VLAN"], rows: [
          ["Vers R-1", "Trunk 802.1Q", "1, 10, 11, 100"],
          ["e0/2 vers le point d'accès", "Trunk 802.1Q, natif 1", "1, 10, 11"],
          ["e1/1 vers UniFi", "Access", "100"],
          ["e1/0 vers PCEmploye", "Access", "10"],
          ["e1/3 vers PCGuest", "Access", "11"],
          ["e0/3 vers PCAdmin", "Access", "1"]
        ] },
        { type: "attention", text: "Piège de l'étape 0 : le schéma indique le contrôleur en 192.168.1.128, alors qu'il est dans le VLAN 100. Son adresse correcte est **192.168.100.128** (interface https://192.168.100.128:8443)." },
        { type: "retenir", items: [
          "Le point d'accès est sur un trunk : il est géré sur le VLAN natif (1) et transporte les VLAN des clients (10 et 11).",
          "Pas besoin du VLAN 100 vers l'AP : aucun client Wi-Fi n'y est placé ; l'AP joint le contrôleur en passant par le routeur."
        ] }
      ]
    },
    {
      id: "nac-reseau",
      titre: "TP NAC : configurer le switch et le routeur",
      quiz: "tp-nac",
      blocs: [
        { type: "code", titre: "Switch Cisco sw1", code: "conf t\nvlan 10\n name Employes\nvlan 11\n name Guest\nvlan 100\n name Serveur\n!\ninterface e1/1\n switchport mode access\n switchport access vlan 100\n!\n! vers le point d'accès\ninterface e0/2\n switchport trunk encapsulation dot1q\n switchport mode trunk\n switchport trunk native vlan 1\n switchport trunk allowed vlan 1,10,11\n!\n! vers R-1\ninterface e0/1\n switchport trunk encapsulation dot1q\n switchport mode trunk\n switchport trunk allowed vlan 1,10,11,100\nend\nwr" },
        { type: "p", text: "Vérification : `show vlan brief` (VLAN et ports access) et `show interfaces trunk` (trunks et VLAN autorisés)." },
        { type: "code", titre: "Routeur Linux R-1 : un routeur « on a stick » avec une sous-interface par VLAN", code: "ip link add link eth1 name eth1.10 type vlan id 10\nip link add link eth1 name eth1.11 type vlan id 11\nip link add link eth1 name eth1.100 type vlan id 100\nip addr add 192.168.10.1/24 dev eth1.10\nip addr add 192.168.11.1/24 dev eth1.11\nip addr add 192.168.100.1/24 dev eth1.100\nip link set eth1 up\nip link set eth1.10 up; ip link set eth1.11 up; ip link set eth1.100 up\nsysctl -w net.ipv4.ip_forward=1                      # active le routage\niptables -t nat -A POSTROUTING -o eth0 -j MASQUERADE  # NAT vers internet" },
        { type: "list", items: [
          "`ip_forward=1` transforme la machine en routeur : elle transmet les paquets d'une interface à l'autre.",
          "`MASQUERADE` fait le NAT : les VLAN privés sortent sur internet avec l'adresse de eth0.",
          "Pour garder la configuration après un redémarrage, on l'écrit dans **/etc/network/interfaces**.",
          "Commencer par `ip a` et `ip r` : une partie est peut-être déjà configurée."
        ] },
        { type: "retenir", items: [
          "Trunk Cisco : encapsulation dot1q, mode trunk, VLAN autorisés (et VLAN natif si besoin).",
          "Linux : une sous-interface eth1.X par VLAN, ip_forward pour router, MASQUERADE pour le NAT."
        ] }
      ]
    },
    {
      id: "nac-unifi",
      titre: "TP NAC : point d'accès, option 43 et UniFi",
      quiz: "tp-nac",
      blocs: [
        { type: "p", text: "**Réinitialiser l'AP** : appui d'environ 10 secondes sur le bouton reset (la LED clignote), ou en SSH (identifiants par défaut **ubnt / ubnt**) avec `set-default`. L'AP redémarre et demande une adresse en DHCP sur son VLAN natif (VLAN 1)." },
        { type: "p", text: "**Problème** : le contrôleur est dans un autre réseau (VLAN 100), donc l'AP ne peut pas le découvrir tout seul. **Solution** : l'option DHCP **43**, envoyée par le serveur DHCP du VLAN où l'AP prend son adresse, lui donne l'adresse du contrôleur." },
        { type: "steps", items: [
          "On écrit chaque octet de l'adresse du contrôleur en hexadécimal : 192 = **C0**, 168 = **A8**, 100 = **64**, 128 = **80**.",
          "On ajoute devant le type **01** (adresse du contrôleur) et la longueur **04** (4 octets).",
          "Résultat : **01 04 C0 A8 64 80**, soit sur Cisco `option 43 hex 0104.C0A8.6480`."
        ] },
        { type: "code", titre: "Option 43 selon le serveur DHCP", code: "! Cisco (pool DHCP du VLAN 1)\nip dhcp pool 1\n option 43 hex 0104.C0A8.6480\n\n# dnsmasq\ndhcp-option=43,01:04:c0:a8:64:80\n\n# Plan B, en SSH sur l'AP\nset-inform http://192.168.100.128:8080/inform" },
        { type: "p", text: "L'AP apparaît alors dans le contrôleur avec le statut **« En attente d'adoption »** : on clique sur **Adopter**. Le contrôleur lui envoie ensuite toute sa configuration." },
        { type: "steps", items: [
          "**Profil RADIUS** (Paramètres → Profils → RADIUS) : adresse du serveur NPS, port 1812, secret partagé, et activer **« VLAN attribué par RADIUS »**.",
          "**Réseaux** : créer les VLAN 10 et 11 en type **« VLAN only »** (passerelle tierce), car le routage et le DHCP sont faits par R-1 et sw1.",
          "**Wi-Fi** : créer le SSID **entrepriseXXX** en **WPA2 Entreprise** avec le profil RADIUS."
        ] },
        { type: "attention", text: "C'est le **point d'accès** qui envoie les requêtes RADIUS, pas le contrôleur. Comme elles traversent deux NAT (R-1 puis NAT1), NPS voit l'adresse du NAT : on déclare une plage (ex. 10.102.74.0/24) comme client RADIUS, ou on lit l'IP source dans l'Observateur d'événements." },
        { type: "retenir", items: [
          "Option 43 = adresse du contrôleur, au format type (01), longueur (04), adresse en hexadécimal.",
          "Contrôleur UniFi : interface en HTTPS sur 8443, inform de l'AP sur 8080.",
          "Dans UniFi : profil RADIUS avec VLAN dynamique, réseaux « VLAN only », SSID en WPA2 Entreprise."
        ] }
      ]
    },
    {
      id: "nac-iptables",
      titre: "TP NAC : isoler les invités avec iptables",
      quiz: "tp-nac",
      blocs: [
        { type: "p", text: "Le VLAN 11 (Guest) doit avoir internet, mais **ne doit joindre ni le VLAN 10 (employés) ni le VLAN 100 (serveurs)**. Le routeur R-1 fait le filtrage." },
        { type: "code", titre: "Règles sur R-1", code: "iptables -A FORWARD -m state --state ESTABLISHED,RELATED -j ACCEPT\niptables -A FORWARD -i eth1.11 -d 192.168.10.0/24 -j DROP\niptables -A FORWARD -i eth1.11 -d 192.168.100.0/24 -j DROP\n# optionnel : bloquer aussi les IP du routeur dans ces VLAN\niptables -A INPUT -i eth1.11 -d 192.168.10.1 -j DROP\niptables -A INPUT -i eth1.11 -d 192.168.100.1 -j DROP\n\niptables -L -v -n                       # vérifier (avec les compteurs)\niptables-save > /etc/iptables/rules.v4  # sauvegarder (iptables-persistent)" },
        { type: "table", head: ["Élément", "Explication"], rows: [
          ["FORWARD", "Trafic qui **traverse** le routeur (d'un VLAN à un autre)"],
          ["INPUT", "Trafic **destiné au routeur** lui-même"],
          ["-i eth1.11", "Paquets qui entrent par l'interface du VLAN 11"],
          ["-d 192.168.10.0/24", "Paquets à destination du VLAN 10"],
          ["ESTABLISHED,RELATED", "Réponses de connexions déjà ouvertes : on les accepte en premier, car les règles sont lues dans l'ordre"]
        ] },
        { type: "table", head: ["Test depuis PCGuest (ou paul)", "Résultat attendu"], rows: [
          ["ping 192.168.10.100 (PCEmploye)", "Échec"],
          ["ping 192.168.100.128 (contrôleur)", "Échec"],
          ["ping 8.8.8.8 (internet)", "Réponse"]
        ] },
        { type: "retenir", items: [
          "Filtrer entre VLAN = chaîne FORWARD du routeur.",
          "Les règles s'appliquent dans l'ordre : ESTABLISHED,RELATED d'abord, puis les DROP.",
          "Sans iptables-save, les règles disparaissent au redémarrage."
        ] }
      ]
    },
    {
      id: "nac-demo",
      titre: "TP NAC : la démonstration",
      quiz: "tp-nac",
      blocs: [
        { type: "table", head: ["Réglage sur le téléphone ou le PC", "Valeur"], rows: [
          ["SSID", "entrepriseXXX"],
          ["Méthode EAP", "PEAP"],
          ["Authentification phase 2", "MSCHAPv2"],
          ["Certificat CA", "Ne pas valider (acceptable en TP avec un certificat auto-signé)"]
        ] },
        { type: "table", head: ["Compte", "Groupe", "Résultat attendu"], rows: [
          ["jean", "Employés", "Adresse en 192.168.10.x"],
          ["paul", "Guest", "Adresse en 192.168.11.x, et pas d'accès aux VLAN 10 et 100"]
        ] },
        { type: "list", items: [
          "Dans UniFi, l'onglet **Clients** montre le VLAN de chaque appareil.",
          "Sur le serveur, l'**Observateur d'événements** montre les 6272 (accordé) ou 6273 (refusé, avec la raison).",
          "Sur R-1, les **baux DHCP** montrent les adresses distribuées.",
          "Vérification finale sur http://check.rt."
        ] },
        { type: "attention", text: "En production, il ne faut **jamais** désactiver la validation du certificat : un faux point d'accès pourrait récupérer les identifiants." }
      ]
    },
    {
      id: "pont-principe",
      titre: "TP pont Wi-Fi : le principe",
      quiz: "tp-bridge",
      blocs: [
        { type: "p", text: "Objectif : **interconnecter deux sites distants** par un pont Wi-Fi, pour que le site B accède à tous les VLAN du site A. Le pont doit se comporter **« comme un fil »** entre SW1 et SW2 : il transporte les trames de niveau 2 de façon transparente, VLAN compris." },
        { type: "list", items: [
          "Matériel : deux **Ubiquiti NanoBeam 5AC** (système airOS), prévus pour l'extérieur (températures extrêmes, vent, neige, humidité).",
          "Portée : environ **10 km**, avec plusieurs centaines de Mbit/s.",
          "Condition : une **visibilité directe** entre les deux sites (relief, immeuble, poteau, ou un lac sans obstacle). Le tableau de bord propose un onglet Fresnel.",
          "Intérêt : quelques centaines d'euros, sans payer de lien d'opérateur (VPN internet ou VPN MPLS)."
        ] },
        { type: "table", head: ["VLAN", "Nom", "Réseau"], rows: [
          ["1", "Administration", "192.168.1.0/24"],
          ["12", "Atelier", "192.168.12.0/24"],
          ["74", "Employés", "réseau relié à NAT1 (192.168.122.0/24 dans la configuration du switch)"]
        ] },
        { type: "retenir", items: [
          "Un pont en mode bridge relie deux réseaux au niveau 2 : les deux switchs se voient comme s'ils étaient câblés.",
          "Le lien SW1 ↔ pont est un trunk qui transporte les VLAN 1, 12 et 74."
        ] }
      ]
    },
    {
      id: "pont-config",
      titre: "TP pont Wi-Fi : la configuration",
      quiz: "tp-bridge",
      blocs: [
        { type: "code", titre: "Routeur R1 du site A (Alpine Linux), fichier de configuration réseau", code: "auto eth0\niface eth0 inet dhcp\n  post-up echo 1 > /proc/sys/net/ipv4/ip_forward\n  post-up iptables -t nat -A POSTROUTING -o eth0 -j MASQUERADE\n\nauto eth1\niface eth1 inet static\n  address 192.168.1.254\n  netmask 255.255.255.0\n\nauto eth1.12\niface eth1.12 inet static\n  address 192.168.12.254\n  netmask 255.255.255.0\n  vlan-raw-device eth1" },
        { type: "p", text: "`vlan-raw-device eth1` indique que eth1.12 est une sous-interface VLAN de eth1. La commande `vtysh` donne un prompt proche de celui de Cisco pour vérifier." },
        { type: "code", titre: "Switch SW1 (extrait)", code: "vlan 12\n name Atelier\nvlan 74\n name Employes\n!\n! vers R1\ninterface e0/0\n switchport trunk encapsulation dot1q\n switchport mode trunk\n switchport trunk allowed vlan 1,12\n! vers le pont\ninterface e0/3\n switchport trunk encapsulation dot1q\n switchport mode trunk\n switchport trunk allowed vlan 1,12,74\n!\n! SW1 reste un switch (pas de routage)\nno ip routing\nip default-gateway 192.168.1.254\nip dhcp excluded-address 192.168.1.1 192.168.1.30\nip dhcp pool VLAN1\n network 192.168.1.0 255.255.255.0\n default-router 192.168.1.254\n dns-server 8.8.8.8" },
        { type: "list", items: [
          "SW1 a une adresse IP dans chaque VLAN (.253), seulement pour les tests de connectivité.",
          "SW1 distribue le DHCP des VLAN 1 et 12. Les adresses exclues sont réservées aux IP fixes (PCAdmin, ponts…).",
          "Les PC sont des conteneurs Docker : on modifie leur configuration réseau depuis GNS3 (format /etc/network/interfaces)."
        ] },
        { type: "steps", items: [
          "**Réinitialiser** chaque pont : une dizaine de secondes sur le bouton près des prises RJ45. Adresse par défaut : **192.168.1.20**.",
          "Se connecter en HTTPS (assistant de configuration), choisir des identifiants admin.",
          "Donner l'adresse **192.168.1.21** au pont du site B : une fois le lien monté, les deux ponts seront sur le même réseau de niveau 2, il faut éviter le conflit.",
          "Mode réseau : **Pont** (bridge).",
          "Pont A : **point d'accès avec le mode PtP** (point à point) : il sert un seul client.",
          "Pont B : **station** (client Wi-Fi) qui s'associe à A avec le bon SSID et la bonne clé.",
          "Sécurité : **WPA2 Personnel** avec une clé qui n'est pas celle par défaut, et un SSID propre au binôme.",
          "Radio : canal attribué au binôme en **20 MHz**, puissance au minimum (**−4 dBm**) car les ponts sont tout proches en salle.",
          "**Alias IP** sur le bridge de chaque VLAN (ex. VLAN 12 : .251 côté A, .252 côté B) pour pouvoir les pinguer."
        ] },
        { type: "retenir", items: [
          "A = point d'accès PtP, B = station. Mode réseau Pont.",
          "Deux ponts réinitialisés ont la même IP (192.168.1.20) : on change celle de B avant de monter le lien.",
          "Puissance minimale et canal étroit en TP pour ne pas gêner les autres binômes."
        ] }
      ]
    },
    {
      id: "pont-mesures",
      titre: "TP pont Wi-Fi : tests et mesures",
      quiz: "tp-bridge",
      blocs: [
        { type: "table", head: ["Depuis PC2 (site B)", "Ce qu'on doit pouvoir pinguer"], rows: [
          ["VLAN 1", "S2, le pont B, le pont A, S1 et R1"],
          ["VLAN 12", "S2, le pont B, le pont A, S1 et R1"],
          ["VLAN 74", "S2, le pont B, le pont A et 192.168.122.1"]
        ] },
        { type: "p", text: "**Débit physique (couche 1) et débit utile (couche 4)** : le tableau de bord affiche la capacité de la liaison (débit de modulation), et l'outil de test de vitesse mesure le débit réellement disponible pour les applications, ainsi que la latence." },
        { type: "table", head: ["Mesure (exemple de capture)", "Valeur"], rows: [
          ["Capacité (couche 1)", "131 Mbit/s"],
          ["Test de vitesse (couche 4), chaque sens", "Environ 77 Mbit/s"],
          ["Part du débit de la couche 1 disponible en couche 4", "77 / 131 ≈ **60 %**"],
          ["Latence (ping)", "Environ 1,7 ms"],
          ["Signal / bruit", "−32 dBm / −88 dBm, soit un SNR de **56 dB**"]
        ] },
        { type: "p", text: "La différence vient des en-têtes, des acquittements et des temps d'accès au canal radio : le débit physique n'est jamais celui que reçoit l'application." },
        { type: "p", text: "**Airview** : l'outil d'analyse du spectre radio intégré au pont. Il aide à choisir la meilleure fréquence." },
        { type: "table", head: ["Vue Airview", "Ce qu'elle montre"], rows: [
          ["Analyse spectrale instantanée", "La puissance reçue sur chaque fréquence, à l'instant présent. Une émission courte disparaît aussitôt."],
          ["Chute d'eau (waterfall)", "Fréquence en abscisse, temps en ordonnée (récent en bas), intensité en couleur. Une émission apparaît en jaune ou rouge. Garde la trace des émissions courtes."],
          ["Chute d'eau du niveau de bruit", "**La plus importante** pour choisir la fréquence : on cherche une zone où le bruit est faible et stable dans le temps."]
        ] },
        { type: "p", text: "Dans l'exemple du TP, la bande **5 500 à 5 750 MHz** est préférable (bruit stable vers −100 dBm/MHz), et la bande 5 150 à 5 350 MHz est à éviter (bruit parfois très élevé). Le bruit dégrade directement le débit, la latence et le taux de pertes." },
        { type: "code", titre: "Mesures avec iperf3", code: "iperf3 -s                       # sur la machine serveur\niperf3 -c 192.168.12.x          # débit montant (le client envoie)\niperf3 -c 192.168.12.x -R       # débit descendant (le serveur envoie)\niperf3 -c 192.168.12.x -u -b 100k  # flux UDP à 100 kbit/s : gigue et pertes" },
        { type: "retenir", items: [
          "Débit utile < débit physique (environ 60 % ici).",
          "SNR = signal − bruit (en dB). Plus il est grand, plus la modulation et le débit sont élevés.",
          "Choisir la fréquence avec la chute d'eau du bruit, observée sur une longue durée.",
          "iperf3 : -s serveur, -c client, -R sens inverse, -u -b pour un flux UDP (gigue)."
        ] }
      ]
    },
    {
      id: "rappels",
      titre: "Rappels Wi-Fi utiles",
      blocs: [
        { type: "p", text: "Ces repères ne viennent pas directement des documents, mais ils aident à interpréter les mesures des TP." },
        { type: "table", head: ["", "2,4 GHz", "5 GHz"], rows: [
          ["Portée et traversée des murs", "Meilleure", "Moins bonne"],
          ["Débit", "Plus faible", "Plus élevé"],
          ["Canaux", "Peu de canaux sans chevauchement (1, 6, 11 en 20 MHz)", "Beaucoup plus de canaux"],
          ["Usage dans les TP", "Bandes 2,4 et 5 GHz côté UniFi", "Le pont NanoBeam 5AC"]
        ] },
        { type: "list", items: [
          "**Largeur de canal** : 20, 40, 80 MHz… Plus large = plus de débit possible, mais plus de risques d'interférences.",
          "**Niveau de signal** en dBm (toujours négatif) : plus il est proche de 0, plus il est fort. −32 dBm est un signal très fort, −90 dBm est à la limite.",
          "**Bruit** : le niveau ambiant, vers −90 à −100 dBm. **SNR = signal − bruit**, en dB.",
          "**Modulation** : un bon SNR permet une modulation dense (ex. 256QAM) et donc plus de débit."
        ] }
      ]
    },
    {
      id: "lexique",
      titre: "Lexique",
      blocs: [
        { type: "table", head: ["Terme", "Définition"], rows: [
          ["802.1X", "Norme IEEE de contrôle d'accès au réseau par port"],
          ["802.1Q", "Norme des VLAN (marquage des trames sur un trunk)"],
          ["AAA", "Authentification, Autorisation, Accounting"],
          ["Access-Accept / Reject", "Réponses finales du serveur RADIUS (accès accordé ou refusé)"],
          ["Adoption", "Prise en charge d'un point d'accès par le contrôleur UniFi"],
          ["AD CS", "Services de certificats Active Directory (autorité de certification)"],
          ["Airview", "Analyseur de spectre radio des équipements airOS"],
          ["EAP", "Extensible Authentication Protocol : format des messages d'authentification"],
          ["EAPOL", "EAP over LAN : EAP transporté sur le lien local, entre le client et l'AP"],
          ["Inform", "Message par lequel l'AP UniFi contacte son contrôleur (port 8080)"],
          ["MASQUERADE", "NAT de type « sortie internet » avec iptables"],
          ["NAC", "Network Access Control : contrôle de l'accès au réseau"],
          ["NAS", "Network Access Server : l'authentificateur (point d'accès, switch)"],
          ["NPS", "Network Policy Server : le serveur RADIUS de Windows Server"],
          ["Option 43", "Option DHCP qui donne au point d'accès l'adresse de son contrôleur"],
          ["PEAP", "Protected EAP : identifiants protégés dans un tunnel TLS (avec MSCHAPv2)"],
          ["PtP", "Point to Point : un point d'accès qui ne sert qu'un seul client (le pont)"],
          ["RADIUS", "Protocole AAA entre le NAS et le serveur (UDP 1812 et 1813)"],
          ["Secret partagé", "Mot de passe commun entre le NAS et le serveur RADIUS"],
          ["SNR", "Rapport signal/bruit, en dB"],
          ["Supplicant", "L'appareil qui demande l'accès"],
          ["Trunk", "Lien qui transporte plusieurs VLAN (trames étiquetées 802.1Q)"],
          ["Tunnel-Pvt-Group-ID", "Attribut RADIUS qui contient le numéro du VLAN attribué"],
          ["VLAN natif", "VLAN dont les trames passent sans étiquette sur un trunk"]
        ] }
      ]
    }
  ]
});
