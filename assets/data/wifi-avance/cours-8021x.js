/* Ressource 802.1X : principe, EAP, RADIUS, WPA2 Entreprise, VLAN dynamique */
RC.registerQuiz("wifi-avance", "cours-8021x", [
  {
    question: "Que définit la norme IEEE 802.1X ?",
    correct: "Le contrôle d'accès au réseau basé sur les ports",
    wrong: ["Le chiffrement des trames Wi-Fi en AES", "Le marquage des trames dans les VLAN", "La norme radio du Wi-Fi à 5 GHz"],
    explanation: "Un appareil doit s'authentifier avant que le port (filaire ou association Wi-Fi) ne laisse passer son trafic. Le marquage VLAN, c'est 802.1Q ; le Wi-Fi, c'est 802.11."
  },
  {
    question: "Quel nom est correct pour la norme d'authentification par port ?",
    correct: "802.1X",
    wrong: ["802.11X", "802.1Q", "802.3af"],
    explanation: "La ressource insiste : c'est 802.1X et non 802.11X. 802.1Q = VLAN, 802.3af = PoE."
  },
  {
    question: "Quels sont les trois acteurs de 802.1X ?",
    correct: "Supplicant, authentificateur (NAS) et serveur d'authentification",
    wrong: ["Client, contrôleur UniFi et routeur de sortie", "Station, point d'accès et switch d'accès", "Utilisateur, serveur DHCP et serveur DNS"],
    explanation: "Exemple du TP : le PC ou le téléphone (supplicant), le point d'accès (authentificateur ou NAS) et le serveur RADIUS NPS (serveur d'authentification)."
  },
  {
    question: "Qui est le supplicant dans un Wi-Fi d'entreprise ?",
    correct: "L'appareil qui veut se connecter (PC, téléphone)",
    wrong: ["Le point d'accès qui relaie l'authentification", "Le serveur RADIUS qui décide de l'accès", "Le contrôleur UniFi qui gère les bornes"],
    explanation: "C'est l'appareil qui demande l'accès et qui doit prouver son identité."
  },
  {
    question: "Dans un Wi-Fi WPA2 Entreprise, quel équipement joue le rôle d'authentificateur (NAS) ?",
    correct: "Le point d'accès",
    wrong: ["Le contrôleur UniFi", "Le serveur NPS", "Le switch du cœur de réseau"],
    explanation: "Tout point d'accès configuré en WPA-Entreprise est un authentificateur 802.1X. C'est lui qui interroge le serveur RADIUS."
  },
  {
    question: "Que signifie NAS dans le contexte de 802.1X et RADIUS ?",
    correct: "Network Access Server : l'équipement qui donne l'accès au réseau",
    wrong: ["Network Attached Storage : un serveur de fichiers", "Network Address System : le serveur DHCP", "Name Authority Server : le serveur DNS"],
    explanation: "Attention au piège : ici, NAS ne désigne pas un disque réseau mais l'authentificateur (le point d'accès ou le switch)."
  },
  {
    question: "Que peut faire le client avant d'être authentifié ?",
    correct: "Seulement échanger les messages d'authentification, relayés par le point d'accès",
    wrong: ["Naviguer sur internet, mais avec un débit limité", "Obtenir une adresse IP par DHCP sur le VLAN natif", "Joindre seulement les serveurs de son propre VLAN"],
    explanation: "Le port est « fermé » à tout autre trafic. Une fois authentifié, le point d'accès laisse passer le trafic du client."
  },
  {
    question: "Quel protocole d'encapsulation transporte l'authentification entre le supplicant et le serveur ?",
    correct: "EAP (Extensible Authentication Protocol)",
    wrong: ["SNMP (Simple Network Management Protocol)", "LDAP (Lightweight Directory Access Protocol)", "TFTP (Trivial File Transfer Protocol)"],
    explanation: "EAP définit le format des messages entre les trois parties. Il existe de nombreuses variantes (EAP-TLS, PEAP-MSCHAPv2…)."
  },
  {
    question: "Entre le point d'accès et le serveur d'authentification, dans quel protocole les données EAP sont-elles réencapsulées ?",
    correct: "RADIUS",
    wrong: ["EAPOL", "HTTP", "SSH"],
    explanation: "Côté client, EAP voyage sur le lien local (EAPOL). L'authentificateur le met dans des paquets RADIUS vers le serveur : il sert d'intermédiaire de confiance qui traduit."
  },
  {
    question: "Comment s'appelle l'encapsulation d'EAP directement sur le lien local, entre le client et le point d'accès ?",
    correct: "EAPOL (EAP over LAN)",
    wrong: ["RADIUS", "PPP", "GRE"],
    explanation: "Le client n'a pas encore d'adresse IP : EAP est transporté directement dans des trames de niveau 2."
  },
  {
    question: "Que signifie RADIUS ?",
    correct: "Remote Authentication Dial-In User Service",
    wrong: ["Radio Access Distributed Identity User System", "Remote Access Directory and Identity Unified Server", "Routing And Domain Identification User Service"],
    explanation: "C'est un protocole AAA, utilisé par les entreprises et les FAI. Exemples de serveurs : FreeRADIUS, Windows NPS."
  },
  {
    question: "Que veut dire AAA ?",
    correct: "Authentification, Autorisation, Accounting (traçabilité)",
    wrong: ["Accès, Adressage, Administration", "Association, Authentification, Acquittement", "Annuaire, Audit, Alerte"],
    explanation: "Authentification : qui es-tu ? Autorisation : à quoi as-tu droit (ex. quel VLAN) ? Accounting : qu'as-tu consommé, quand ?"
  },
  {
    question: "Quel port utilise RADIUS pour l'authentification ?",
    correct: "UDP 1812",
    wrong: ["TCP 1812", "UDP 1813", "TCP 389"],
    explanation: "UDP 1812 = authentification, UDP 1813 = accounting. TCP 389 est le port de LDAP."
  },
  {
    question: "À quoi sert le port UDP 1813 ?",
    correct: "À l'accounting RADIUS (comptabilité des sessions)",
    wrong: ["À l'authentification RADIUS", "À l'adoption des points d'accès UniFi", "À l'interface web du contrôleur"],
    explanation: "Il faut autoriser UDP 1812 et 1813 en entrée sur le pare-feu du serveur NPS."
  },
  {
    question: "À quoi sert le secret partagé RADIUS ?",
    correct: "À authentifier les échanges entre le NAS et le serveur RADIUS",
    wrong: ["C'est le mot de passe Wi-Fi des utilisateurs", "C'est la clé du certificat de l'autorité", "C'est le mot de passe d'administration de l'AP"],
    explanation: "Il doit être identique des deux côtés : dans le profil RADIUS d'UniFi et dans la déclaration du client RADIUS sur NPS."
  },
  {
    question: "Quelle réponse RADIUS signifie que l'accès est accordé ?",
    correct: "Access-Accept",
    wrong: ["Access-Challenge", "Access-Request", "Accounting-Response"],
    explanation: "Séquence : Access-Request (du NAS), Access-Challenge (échanges EAP), puis Access-Accept ou Access-Reject."
  },
  {
    question: "Pourquoi voit-on plusieurs Access-Challenge pendant une authentification 802.1X ?",
    correct: "Client et serveur échangent plusieurs messages EAP (tunnel TLS, identifiants) avant de décider",
    wrong: ["Le serveur a refusé plusieurs fois le client avant d'accepter", "Le NAS retransmet sa demande parce que le secret partagé est faux", "Chaque challenge correspond à un VLAN différent proposé au client"],
    explanation: "Une méthode comme PEAP demande plusieurs allers-retours. Chaque réponse du client repart dans un nouvel Access-Request."
  },
  {
    question: "Quelle méthode d'authentification EAP est utilisée dans les TP avec NPS ?",
    correct: "PEAP avec MSCHAPv2 (identifiant et mot de passe)",
    wrong: ["EAP-TLS avec un certificat sur chaque client", "WPA2-PSK avec une clé partagée", "Portail captif web"],
    explanation: "Microsoft : PEAP (Protected EAP). Le serveur présente un certificat, puis le mot de passe passe dans un tunnel TLS avec MSCHAPv2."
  },
  {
    question: "Pourquoi le serveur NPS a-t-il besoin d'un certificat pour PEAP ?",
    correct: "Pour créer le tunnel TLS qui protège l'échange du mot de passe",
    wrong: ["Pour chiffrer le disque dur du serveur Windows", "Pour signer les adresses IP distribuées par le DHCP", "Pour activer le routage entre les VLAN du réseau"],
    explanation: "C'est pour ça qu'on installe une autorité de certification (AD CS) ou qu'on génère un certificat auto-signé."
  },
  {
    question: "Quelle différence entre EAP-TLS et PEAP-MSCHAPv2 ?",
    correct: "EAP-TLS exige un certificat par client ; PEAP utilise identifiant et mot de passe",
    wrong: ["EAP-TLS n'utilise aucun certificat, PEAP en exige un par client", "PEAP fonctionne sans serveur RADIUS, contrairement à EAP-TLS", "Ce sont deux noms différents pour exactement la même méthode"],
    explanation: "EAP-TLS est plus sûr mais plus lourd à déployer. PEAP-MSCHAPv2 ne demande qu'un certificat côté serveur."
  },
  {
    question: "En WPA2 Personnel, comment les utilisateurs s'authentifient-ils ?",
    correct: "Avec une même clé partagée (PSK) pour tout le monde",
    wrong: ["Avec un compte personnel vérifié par RADIUS", "Avec un certificat par utilisateur", "Sans aucune clé"],
    explanation: "WPA2 Personnel = une clé commune. WPA2 Entreprise = un compte par utilisateur, vérifié par un serveur RADIUS (802.1X)."
  },
  {
    question: "Quel avantage principal apporte WPA2 Entreprise par rapport à WPA2 Personnel ?",
    correct: "Chaque utilisateur a son propre compte, révocable, et peut recevoir son propre VLAN",
    wrong: ["Il fonctionne sans serveur, donc il est plus simple à déployer", "Il est plus rapide à configurer sur chaque point d'accès", "Il augmente le débit radio grâce à un meilleur chiffrement"],
    explanation: "Si un employé part, on désactive son compte sans changer la clé de tout le monde. Et RADIUS peut décider du VLAN."
  },
  {
    question: "Quel est l'objectif des TP Wi-Fi d'entreprise avec 802.1X ?",
    correct: "Un seul SSID, et chaque utilisateur reçoit le VLAN de son groupe",
    wrong: ["Un SSID différent par service, chacun avec sa propre clé", "Un SSID ouvert à tous, avec un portail captif web", "Un SSID par point d'accès, pour répartir la charge"],
    explanation: "Exemple : jean (Employés) arrive dans le VLAN 10, paul (Guest) dans le VLAN 11, sur le même SSID."
  },
  {
    question: "Quel attribut RADIUS contient le numéro du VLAN attribué ?",
    correct: "Tunnel-Pvt-Group-ID",
    wrong: ["Tunnel-Type", "Tunnel-Medium-Type", "Filter-Id"],
    explanation: "On le définit en type chaîne avec le numéro du VLAN (ex. 10)."
  },
  {
    question: "Quelle valeur prend l'attribut Tunnel-Type pour une attribution de VLAN ?",
    correct: "Virtual LANs (VLAN)",
    wrong: ["802", "PPTP", "L2TP"],
    explanation: "Les trois attributs vont ensemble : Tunnel-Type = VLAN, Tunnel-Medium-Type = 802, Tunnel-Pvt-Group-ID = numéro du VLAN."
  },
  {
    question: "Quelle valeur prend l'attribut Tunnel-Medium-Type ?",
    correct: "802 (tous les médias 802, dont Ethernet)",
    wrong: ["VLAN (le type de tunnel utilisé)", "IPv4 (le protocole de niveau 3)", "Le numéro du VLAN attribué (ex. 10)"],
    explanation: "Il indique le type de média sur lequel s'applique le tunnel (ici les réseaux IEEE 802)."
  },
  {
    question: "Qui décide du VLAN d'un utilisateur dans une attribution dynamique ?",
    correct: "Le serveur RADIUS, selon la stratégie qui correspond à l'utilisateur",
    wrong: ["Le client, dans les paramètres de son profil Wi-Fi", "Le switch, selon le port physique de l'AP", "Le serveur DHCP, selon l'adresse MAC du client"],
    explanation: "Le serveur renvoie les attributs Tunnel-* dans l'Access-Accept, et le point d'accès place le client dans ce VLAN."
  },
  {
    question: "Une fois le client placé dans son VLAN, comment obtient-il son adresse IP ?",
    correct: "Par le serveur DHCP de ce VLAN",
    wrong: ["Le serveur RADIUS la lui donne", "Le point d'accès la calcule depuis le VLAN", "Il garde celle du VLAN natif"],
    explanation: "Il faut donc un DHCP (et une passerelle) dans chaque VLAN utilisateur. jean reçoit une IP en 192.168.10.x, paul en 192.168.11.x."
  },
  {
    question: "Quels exemples de serveurs RADIUS cite la ressource ?",
    correct: "FreeRADIUS et Windows NPS",
    wrong: ["Apache et Nginx", "Bind et Unbound", "ISC DHCP et dnsmasq"],
    explanation: "NPS (Network Policy Server) est le serveur RADIUS de Windows Server, utilisé en TP."
  }
]);
