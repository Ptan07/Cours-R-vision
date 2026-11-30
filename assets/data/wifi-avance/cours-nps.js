/* Ressource 802.1X : configuration de NPS sous Windows Server, certificats et diagnostic */
RC.registerQuiz("wifi-avance", "cours-nps", [
  {
    question: "Que signifie NPS ?",
    correct: "Network Policy Server : le serveur RADIUS de Windows Server",
    wrong: ["Network Protection Service : l'antivirus réseau de Windows", "Name Policy Server : le DNS de Windows", "Network Port Switch : un switch virtuel Hyper-V"],
    explanation: "On l'installe avec le rôle « Services de stratégie et d'accès réseau »."
  },
  {
    question: "Quels rôles Windows Server installe-t-on dans la ressource ?",
    correct: "AD CS (certificats) et Services de stratégie et d'accès réseau (NPS)",
    wrong: ["DHCP et DNS, pour distribuer les adresses aux clients", "Hyper-V et IIS, pour héberger le contrôleur UniFi", "Services de fichiers et WSUS, pour les mises à jour"],
    explanation: "AD CS fournit l'autorité de certification (certificat pour PEAP). NPS fournit le serveur RADIUS."
  },
  {
    question: "Quel type d'autorité de certification choisit-on dans la ressource ?",
    correct: "Une autorité autonome de type racine",
    wrong: ["Une autorité d'entreprise subordonnée", "Une autorité publique (Let's Encrypt)", "Aucune, NPS n'en a pas besoin"],
    explanation: "Paramètres : RSA 2048 bits, hachage SHA256, noms proposés par défaut, validité de 5 ans."
  },
  {
    question: "Quels paramètres cryptographiques sont demandés pour l'autorité de certification ?",
    correct: "RSA 2048 bits et SHA256",
    wrong: ["AES 128 bits et MD5", "RSA 512 bits et SHA1", "DES et CRC32"],
    explanation: "Avec une validité de 5 ans et les noms proposés par défaut."
  },
  {
    question: "Sans domaine, comment générer rapidement un certificat pour PEAP ?",
    correct: "New-SelfSignedCertificate en PowerShell administrateur",
    wrong: ["ipconfig /renew dans une invite de commandes", "certutil -ping pour contacter l'autorité", "gpupdate /force pour appliquer les stratégies"],
    explanation: "Exemple : New-SelfSignedCertificate -DnsName \"nps.local\" -CertStoreLocation cert:\\LocalMachine\\My."
  },
  {
    question: "À quoi servent les groupes (ex. Employés, Atelier, Guest) créés dans l'annuaire ?",
    correct: "Ils servent de condition dans les stratégies NPS pour choisir le VLAN",
    wrong: ["Ils donnent les droits d'administration sur les points d'accès", "Ils créent automatiquement un SSID par groupe dans UniFi", "Ils définissent les plages DHCP de chaque VLAN"],
    explanation: "Une stratégie par groupe : si l'utilisateur est dans Employés, VLAN 10 ; s'il est dans Guest, VLAN 11."
  },
  {
    question: "Sur un serveur autonome (sans Active Directory), où crée-t-on les utilisateurs et les groupes ?",
    correct: "Dans lusrmgr.msc (utilisateurs et groupes locaux)",
    wrong: ["Dans dhcpmgmt.msc (console DHCP)", "Dans eventvwr.msc (observateur d'événements)", "Dans regedit (éditeur du registre)"],
    explanation: "Avec un domaine, on utilise la console Utilisateurs et ordinateurs Active Directory."
  },
  {
    question: "Dans NPS, qu'est-ce qu'un « client RADIUS » ?",
    correct: "L'équipement autorisé à interroger le serveur : le NAS (point d'accès)",
    wrong: ["L'utilisateur Wi-Fi qui se connecte avec son compte", "Le PC de l'administrateur qui configure NPS", "Le serveur DHCP qui distribue les adresses"],
    explanation: "On le déclare avec son adresse IP et le secret partagé. Sans cette déclaration, NPS ignore les requêtes."
  },
  {
    question: "Quelles informations faut-il donner pour déclarer un client RADIUS dans NPS ?",
    correct: "Son adresse IP (ou une plage) et le secret partagé",
    wrong: ["Son adresse MAC et le SSID", "Le nom de l'utilisateur et son mot de passe", "Le numéro de VLAN et la passerelle"],
    explanation: "Le secret doit être exactement le même que celui configuré dans le profil RADIUS d'UniFi."
  },
  {
    question: "Dans l'assistant « Configurer 802.1X » de NPS, quel type de connexion choisit-on pour le Wi-Fi ?",
    correct: "Connexions sans fil sécurisées",
    wrong: ["Connexions filaires sécurisées", "Connexions VPN", "Connexions d'accès à distance"],
    explanation: "On lui donne un nom explicite, par exemple « Accès Atelier vlan 20 »."
  },
  {
    question: "Quelle méthode d'authentification choisit-on dans l'assistant NPS ?",
    correct: "Microsoft : PEAP (Protected EAP)",
    wrong: ["Microsoft : carte à puce ou autre certificat", "CHAP non chiffré", "Aucune authentification"],
    explanation: "PEAP utilise le certificat du serveur et protège l'échange MSCHAPv2."
  },
  {
    question: "Où règle-t-on le VLAN attribué dans l'assistant NPS ?",
    correct: "Dans « Configurer les contrôles du trafic », via les attributs RADIUS standard",
    wrong: ["Dans les propriétés de la carte réseau du serveur Windows", "Dans la console DHCP, en créant une étendue par VLAN", "Dans le profil Wi-Fi enregistré sur le téléphone du client"],
    explanation: "On renseigne Tunnel-Type, Tunnel-Medium-Type et Tunnel-Pvt-Group-ID (le numéro du VLAN, en type chaîne)."
  },
  {
    question: "Où retrouve-t-on les stratégies créées par l'assistant ?",
    correct: "NPS → Stratégies → Stratégies réseau",
    wrong: ["NPS → Clients RADIUS", "Observateur d'événements → Système", "Gestionnaire de serveur → Rôles"],
    explanation: "On peut y modifier les conditions (groupes), la méthode d'authentification et les attributs RADIUS."
  },
  {
    question: "Pourquoi l'ordre de traitement des stratégies réseau est-il important ?",
    correct: "NPS applique la première stratégie dont les conditions correspondent",
    wrong: ["NPS applique toutes les stratégies en même temps et les combine", "NPS applique toujours la dernière stratégie qui a été créée", "L'ordre n'a aucun effet, seul le nom de la stratégie compte"],
    explanation: "Les stratégies par défaut refusent l'accès. Si elles passent avant la tienne, l'utilisateur est refusé : place ta stratégie en ordre 1."
  },
  {
    question: "Dans quel journal trouve-t-on les événements de NPS ?",
    correct: "Observateur d'événements → Journaux Windows → Sécurité",
    wrong: ["Observateur d'événements → Journaux Windows → Application", "Observateur d'événements → Journaux Windows → Installation", "Observateur d'événements → Journaux des applications → DHCP"],
    explanation: "On filtre avec Source = Microsoft Windows Security Auditing et Catégorie = Serveur NPS. Pense à rafraîchir avec F5."
  },
  {
    question: "Que signifie l'événement 6272 dans le journal de NPS ?",
    correct: "L'accès a été accordé à l'utilisateur",
    wrong: ["L'accès a été refusé", "Le service NPS a démarré", "Le certificat a expiré"],
    explanation: "6272 = succès de l'audit (accès accordé). 6273 = échec (accès refusé)."
  },
  {
    question: "Que signifie l'événement 6273 ?",
    correct: "L'accès a été refusé ; la raison est dans l'onglet Détails",
    wrong: ["L'accès a été accordé et le VLAN a été attribué", "Un nouveau client RADIUS a été ajouté dans NPS", "Le serveur NPS a redémarré après une mise à jour"],
    explanation: "L'onglet Détails indique le ReasonCode et la raison précise de l'échec."
  },
  {
    question: "Un événement 6273 indique « ReasonCode 66 ». Que faut-il vérifier ?",
    correct: "Que la méthode d'authentification (PEAP) est bien activée dans la stratégie",
    wrong: ["Que l'utilisateur a bien obtenu une adresse IP par DHCP", "Que le câble réseau du serveur NPS est bien branché", "Que le SSID est bien diffusé par le point d'accès"],
    explanation: "Raison 66 : l'utilisateur a essayé une méthode d'authentification qui n'est pas activée sur la stratégie correspondante."
  },
  {
    question: "Quelle commande permet de voir les échanges RADIUS sur le point d'accès ?",
    correct: "tcpdump -npi br0 port 1812 -vvv",
    wrong: ["show radius statistics", "ipconfig /all", "netstat -r"],
    explanation: "-n : pas de résolution de noms, -p : pas de mode promiscuité, -i br0 : interface pont de l'AP, -vvv : très détaillé."
  },
  {
    question: "Quels messages doit-on voir entre le NAS (AP) et le serveur RADIUS ?",
    correct: "Access-Request, puis des Access-Challenge, puis Access-Accept (ou Access-Reject)",
    wrong: ["DHCP Discover, Offer, Request, puis Ack", "SYN, SYN-ACK, puis ACK (connexion TCP)", "ARP Request, puis ARP Reply"],
    explanation: "Le NAS envoie les Access-Request, le serveur répond par des challenges jusqu'à la décision finale."
  },
  {
    question: "Où peut-on faire une capture Wireshark dans le labo GNS3 ?",
    correct: "Directement depuis GNS3, en cliquant sur un lien",
    wrong: ["Seulement sur le serveur Windows, avec un logiciel installé", "Seulement sur le téléphone, avec une application dédiée", "Nulle part : GNS3 ne permet pas de capturer les trames"],
    explanation: "Le filtre radius dans Wireshark permet d'isoler les échanges entre l'AP et NPS."
  },
  {
    question: "Le serveur NPS ne reçoit aucune requête de l'AP. Quelle est une cause probable ?",
    correct: "L'AP n'est pas déclaré comme client RADIUS, ou UDP 1812 est bloqué",
    wrong: ["L'utilisateur n'est pas dans le bon groupe de l'annuaire", "Le certificat du serveur est auto-signé et non validé", "La plage DHCP du VLAN 10 n'a plus d'adresse libre"],
    explanation: "Un mauvais groupe ou un problème de certificat donne un 6273. Si rien n'arrive (ou si les requêtes sont ignorées), c'est la déclaration du client RADIUS ou le réseau."
  }
]);
