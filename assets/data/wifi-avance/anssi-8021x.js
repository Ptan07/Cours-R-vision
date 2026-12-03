/* Document ANSSI : guide « Recommandations de déploiement du protocole 802.1X » (ANSSI-PA-043, 2018) */
RC.registerQuiz("wifi-avance", "anssi-8021x", [
  /* ---------- Vocabulaire ---------- */
  {
    question: "Dans le guide 802.1X de l'ANSSI, que désigne le mot « client » ?",
    correct: "Le switch ou le point d'accès (l'authentificateur)",
    wrong: ["Le PC de l'utilisateur qui veut se connecter", "Le serveur RADIUS qui décide de l'accès", "Le logiciel wpa_supplicant sous Linux"],
    explanation: "Piège de vocabulaire : chez l'ANSSI, le « client » est l'élément de confiance qui offre les ports (switch, borne Wi-Fi), appelé authenticator dans la norme. L'appareil de l'utilisateur est le supplicant, et le « serveur » est le serveur AAA (RADIUS)."
  },
  {
    question: "Que signifie AAA ?",
    correct: "Authentication, Authorization, Accounting",
    wrong: ["Access, Association, Authentication", "Administration, Audit, Alerting", "Address, Assignment, Allocation"],
    explanation: "Authentification, autorisation et traçabilité (journalisation). Le serveur AAA fournit ces trois services : dans un réseau 802.1X, c'est le serveur RADIUS."
  },
  {
    question: "Qu'est-ce que le supplicant, selon le guide ?",
    correct: "Le logiciel de l'équipement qui cherche à se connecter",
    wrong: ["Le switch qui ouvre ou ferme le port", "Le serveur qui vérifie les identifiants", "Le pare-feu placé entre les VLAN"],
    explanation: "C'est le logiciel sur le poste ou le téléphone qui s'authentifie pour obtenir la connectivité Ethernet. Le mot n'a pas de traduction française standard."
  },
  {
    question: "Quel Ethertype identifie le protocole EAPoL ?",
    correct: "0x888E",
    wrong: ["0x0800", "0x8100", "0x86DD"],
    explanation: "EAPoL (EAP over LAN) transporte EAP directement dans les trames Ethernet. Pour ne pas confondre : 0x0800 = IPv4, 0x8100 = étiquette VLAN 802.1Q, 0x86DD = IPv6."
  },
  {
    question: "Qu'est-ce que le « réseau de confiance » dans le guide ?",
    correct: "Le réseau maîtrisé où les switchs et bornes parlent au serveur",
    wrong: ["Le réseau des utilisateurs après authentification", "Le réseau Wi-Fi réservé aux invités", "Internet, à travers un tunnel VPN"],
    explanation: "Il transporte les échanges d'authentification et d'autorisation, la clé maîtresse Wi-Fi et la journalisation entre les clients et le serveur. Son trafic est faible, mais très sensible."
  },
  {
    question: "Qu'est-ce que le « réseau à accès contrôlé » ?",
    correct: "Le réseau des utilisateurs, dont l'accès est protégé par AAA",
    wrong: ["Le réseau entre les switchs et le serveur RADIUS", "Le réseau d'administration des équipements", "Le lien qui relie le site à Internet"],
    explanation: "C'est le réseau (physique ou virtuel) dont on veut maîtriser les accès. Les supplicants n'y accèdent qu'après authentification et autorisation."
  },

  /* ---------- Fonctionnement ---------- */
  {
    question: "Dans l'état « non autorisé », quel trafic passe sur le port ?",
    correct: "Uniquement le trafic EAPoL",
    wrong: ["Uniquement le trafic DHCP et DNS", "Tout le trafic IP, sauf Internet", "Aucun trafic, même pas EAPoL"],
    explanation: "Seul l'EAPoL passe entre le client et le supplicant, pour permettre l'authentification. Dans l'état autorisé, tout le trafic passe, notamment l'IP."
  },
  {
    question: "Dans quel état sont les ports d'un réseau 802.1X par défaut ?",
    correct: "Non autorisé",
    wrong: ["Autorisé", "Désactivé administrativement", "En mode trunk"],
    explanation: "Par défaut, le port est fermé (non autorisé). C'est le serveur qui commande son ouverture après avoir authentifié et autorisé le supplicant."
  },
  {
    question: "Que se passe-t-il si le serveur RADIUS ne répond pas ?",
    correct: "Le port reste fermé : l'utilisateur n'a pas accès au réseau",
    wrong: ["Le port s'ouvre tout seul au bout de 30 secondes", "Le switch authentifie lui-même l'utilisateur", "Le port passe dans le VLAN par défaut"],
    explanation: "Sans réponse du serveur, rien ne s'ouvre. La disponibilité du serveur est donc vitale : d'où la recommandation d'avoir au moins deux serveurs (R12)."
  },
  {
    question: "Qu'appelle-t-on la « rupture protocolaire » réalisée par le client (switch ou borne) ?",
    correct: "EAPoL côté supplicant, RADIUS sur IP côté serveur",
    wrong: ["IPv4 côté supplicant, IPv6 côté serveur", "TCP côté supplicant, UDP côté serveur", "Wi-Fi côté supplicant, fibre côté serveur"],
    explanation: "Le supplicant n'a aucune connectivité IP avant d'être autorisé. Le client reçoit donc l'EAP en EAPoL et le relaie au serveur dans des paquets RADIUS."
  },
  {
    question: "En combien d'étapes se fait la connexion à un réseau 802.1X, selon le guide ?",
    correct: "4 : initialisation, identification, négociation EAP, authentification",
    wrong: ["2 : association au réseau, puis chiffrement du lien", "3 : DHCP, résolution DNS, puis connexion au serveur", "5 : scan, association, DHCP, NAT, puis routage IP"],
    explanation: "1. Le client détecte la connexion et met le port en non autorisé. 2. Il demande l'identité et la transmet au serveur. 3. Le serveur propose une méthode EAP. 4. Échanges selon la méthode, puis Access-Accept ou Access-Reject."
  },
  {
    question: "Pendant l'identification, que fait le client après avoir reçu l'EAP-Response/Identity ?",
    correct: "Il transmet l'identité au serveur dans un Access-Request",
    wrong: ["Il ouvre le port et donne une adresse IP", "Il renvoie un EAP-Success au supplicant", "Il interroge le serveur DHCP du VLAN"],
    explanation: "Ordre : EAP-Request/Identity (client vers supplicant), EAP-Response/Identity (supplicant vers client), puis Access-Request (client vers serveur)."
  },
  {
    question: "Quel paquet RADIUS le serveur utilise-t-il pour proposer la méthode EAP ?",
    correct: "Access-Challenge",
    wrong: ["Access-Accept", "Access-Reject", "Accounting-Request"],
    explanation: "Le serveur envoie un Access-Challenge contenant la méthode demandée. Le client la transmet au supplicant dans une trame EAP-Request."
  },
  {
    question: "Que se passe-t-il si le supplicant refuse la méthode EAP proposée ?",
    correct: "Il renvoie les méthodes qu'il supporte et la négociation recommence",
    wrong: ["Le port s'ouvre en mode dégradé, sans chiffrement", "Le serveur envoie directement un Access-Accept", "La borne le place dans le VLAN invité"],
    explanation: "La négociation continue jusqu'à trouver une méthode commune. Sans méthode commune, l'authentification échoue et le port reste fermé."
  },
  {
    question: "Quand le port passe-t-il à l'état autorisé ?",
    correct: "Quand le serveur répond Access-Accept",
    wrong: ["Dès que le supplicant envoie son identité", "Quand le serveur envoie un Access-Challenge", "Dès que le câble est branché"],
    explanation: "Access-Accept : le client ouvre le port et le supplicant a sa connectivité Ethernet. Access-Reject : le port reste fermé, seul l'EAP passe."
  },
  {
    question: "Que fait le client à la déconnexion (message EAP dédié ou lien physique coupé) ?",
    correct: "Il remet le port à l'état non autorisé",
    wrong: ["Il laisse le port ouvert pour la prochaine fois", "Il demande au serveur de supprimer le compte", "Il redémarre le port en mode trunk"],
    explanation: "Chaque nouvelle connexion repasse par toute l'authentification : un appareil branché ensuite sur la même prise ne profite pas de l'ancienne ouverture."
  },
  {
    question: "Quel protocole AAA l'ANSSI recommande-t-elle entre les clients et le serveur (R1) ?",
    correct: "RADIUS",
    wrong: ["Diameter", "TACACS+", "Kerberos"],
    explanation: "La norme 802.1X cite RADIUS et Diameter. Diameter est le successeur de RADIUS, mais il est rarement pris en charge par les switchs et bornes des entreprises : on prend donc RADIUS."
  },
  {
    question: "Qu'est-ce que le protocole Diameter ?",
    correct: "Le successeur de RADIUS, standard d'authentification en 3G et 4G",
    wrong: ["Une méthode EAP par certificat pour le Wi-Fi", "Un protocole de chiffrement des liens filaires", "Le nom du serveur RADIUS de Microsoft"],
    explanation: "Diameter est utilisé dans les réseaux mobiles 3G et 4G. Le serveur RADIUS de Microsoft, lui, c'est NPS (celui de ton TP)."
  },
  {
    question: "Quelles RFC décrivent RADIUS pour l'authentification et pour la journalisation (accounting) ?",
    correct: "RFC 2865 pour l'authentification, RFC 2866 pour la journalisation",
    wrong: ["RFC 2866 pour l'authentification, RFC 2865 pour la journalisation", "RFC 3748 pour l'authentification, RFC 5281 pour la journalisation", "RFC 791 pour l'authentification, RFC 793 pour la journalisation"],
    explanation: "RFC 2865 : authentification et autorisation RADIUS. RFC 2866 : accounting. (RFC 3748 = EAP, RFC 5281 = EAP-TTLS, RFC 791 = IPv4, RFC 793 = TCP.)"
  },

  /* ---------- Méthodes EAP ---------- */
  {
    question: "Pourquoi EAP-MD5 ne peut-il pas être utilisé en Wi-Fi ?",
    correct: "Il ne négocie aucune clé de chiffrement",
    wrong: ["Il est trop lent pour les réseaux sans fil", "Il exige un certificat sur chaque borne", "Il ne fonctionne qu'en IPv6"],
    explanation: "Le Wi-Fi a besoin d'une clé de chiffrement issue de l'authentification. EAP-MD5 n'en produit pas, en plus d'être faible (pas d'authentification du serveur, dictionnaire, homme du milieu)."
  },
  {
    question: "Quelles sont les faiblesses d'EAP-MD5 ?",
    correct: "Pas d'authentification du serveur et attaque par dictionnaire",
    wrong: ["Il exige une PKI complète et des certificats clients", "Il chiffre trop fort pour les vieux équipements", "Il masque l'identité, ce qui gêne la traçabilité"],
    explanation: "EAP-MD5 est un simple défi-réponse avec MD5 : vulnérable au dictionnaire et à l'homme du milieu, il n'authentifie pas le serveur et ne négocie pas de clés."
  },
  {
    question: "À quoi la résistance d'EAP-MSCHAPv2 utilisé seul est-elle équivalente, selon le guide ?",
    correct: "À celle d'une clé DES",
    wrong: ["À celle d'une clé AES-256", "À celle d'une clé RSA-4096", "À celle d'un certificat X.509"],
    explanation: "MSCHAPv2 seul offre une authentification mutuelle par mot de passe, mais il est vulnérable au dictionnaire et sa résistance équivaut à une clé DES, soit 56 bits : faible."
  },
  {
    question: "Comment fonctionne EAP-TLS ?",
    correct: "Certificat côté serveur et côté supplicant",
    wrong: ["Un mot de passe envoyé dans un tunnel TLS", "Un défi-réponse avec la fonction MD5", "Un code PIN à 8 chiffres saisi sur la borne"],
    explanation: "C'est une authentification mutuelle par certificats, avec un handshake TLS. Le guide la considère comme sûre."
  },
  {
    question: "Quelle contrainte EAP-TLS impose-t-il ?",
    correct: "Une infrastructure de gestion de clés (PKI) pour les certificats",
    wrong: ["Un mot de passe de 22 caractères par utilisateur", "Un serveur Diameter en plus du serveur RADIUS", "Une borne Wi-Fi 6 compatible OFDMA"],
    explanation: "Le serveur et chaque supplicant doivent avoir un certificat : il faut donc une PKI (IGC) pour les émettre, les renouveler et les révoquer."
  },
  {
    question: "Quel défaut EAP-TLS garde-t-il ?",
    correct: "L'identité du supplicant est visible pendant la connexion",
    wrong: ["Le serveur n'est pas authentifié par le client", "Les clés de chiffrement ne sont pas négociées", "Il est vulnérable aux attaques par dictionnaire"],
    explanation: "L'identité apparaît dans le Common Name du certificat ou dans le champ Identity. Le « mode privacy » corrige ça, mais il est optionnel et peu implémenté."
  },
  {
    question: "Comment fonctionne PEAP ?",
    correct: "Tunnel TLS (certificat serveur), puis mot de passe dedans",
    wrong: ["Un certificat sur chaque poste, sans aucun tunnel", "Un mot de passe haché en MD5 envoyé en clair", "Un code PIN WPS échangé avec la borne"],
    explanation: "Phase 1 : le serveur s'authentifie par certificat et un tunnel TLS se crée. Phase 2 : le supplicant s'authentifie dans le tunnel avec une méthode interne, le plus souvent EAP-MSCHAPv2."
  },
  {
    question: "Quel certificat PEAP exige-t-il obligatoirement ?",
    correct: "Seulement le certificat du serveur",
    wrong: ["Un certificat sur chaque poste client", "Un certificat sur chaque point d'accès", "Aucun certificat"],
    explanation: "Les certificats clients sont optionnels : ils dépendent de la méthode interne choisie (PEAP peut aussi utiliser EAP-TLS à l'intérieur)."
  },
  {
    question: "Quelle entreprise a créé PEAP ?",
    correct: "Microsoft",
    wrong: ["Cisco", "Apple", "Ubiquiti"],
    explanation: "PEAP a été créé et défini par Microsoft, qui publie librement ses spécifications. Il est natif dans Windows, d'où son usage dans le TP avec NPS."
  },
  {
    question: "Que signifie « PEAP-MSCHAPv2 » ?",
    correct: "MSCHAPv2 utilisé dans le tunnel TLS de PEAP",
    wrong: ["MSCHAPv2 utilisé seul, sans aucun tunnel TLS", "PEAP avec un certificat client obligatoire", "Un mélange de PEAP et du code PIN WPS"],
    explanation: "Le mot de passe (MSCHAPv2) est échangé à l'intérieur du tunnel TLS monté avec le certificat du serveur. C'est la configuration de ton TP NPS."
  },
  {
    question: "Quel niveau de sécurité le guide accorde-t-il à PEAP ?",
    correct: "Correct, si on suit les recommandations",
    wrong: ["Faible, quelle que soit la configuration", "Parfait, sans aucune condition", "Interdit en Wi-Fi depuis 2018"],
    explanation: "PEAP atteint un niveau correct sous réserve d'appliquer les recommandations, notamment R6 : interdire les méthodes non encapsulées sur le serveur."
  },
  {
    question: "Quels avantages EAP-TTLS a-t-il ?",
    correct: "Identité masquée et certificat serveur seulement",
    wrong: ["Aucun certificat, même côté serveur", "Compatibilité totale avec PEAP", "Plus rapide car il n'utilise pas TLS"],
    explanation: "EAP-TTLS masque l'identité du supplicant, accepte plusieurs méthodes internes souvent déjà en place (PAP, MSCHAPv2…), et n'exige qu'un certificat serveur."
  },
  {
    question: "PEAP et EAP-TTLS sont-ils compatibles entre eux ?",
    correct: "Non : ils se ressemblent mais sont incompatibles",
    wrong: ["Oui, ce sont deux noms du même protocole", "Oui, si le serveur tourne sous Windows", "Non, car TTLS n'utilise pas de tunnel"],
    explanation: "Les deux fonctionnent en deux phases (tunnel TLS, puis méthode interne), mais ce sont des protocoles différents et incompatibles."
  },
  {
    question: "Quelle faiblesse le guide signale-t-il pour EAP-TTLS ?",
    correct: "Clés issues du seul tunnel TLS : homme du milieu possible",
    wrong: ["Il envoie le mot de passe en clair sur le réseau", "Il exige un certificat sur chaque poste", "Il ne fonctionne pas sous Linux"],
    explanation: "Les clés ne dépendent pas de l'authentification interne. Un attaquant peut monter le tunnel avec le serveur et relayer la méthode interne du supplicant. EAP-TTLS doit donc toujours s'accompagner de R6. PEAP n'a pas ce défaut (R9)."
  },
  {
    question: "Pourquoi PEAP-MSCHAPv2 respecte-t-il R9, contrairement à EAP-TTLS ?",
    correct: "Ses clés viennent des deux authentifications",
    wrong: ["Il n'utilise aucune méthode interne", "Il exige un certificat sur chaque poste", "Il n'envoie jamais de clé à la borne"],
    explanation: "R9 : avec une authentification asymétrique, les clés doivent venir des deux authentifications, et la méthode interne doit produire des secrets partagés. C'est le cas de PEAP avec EAP-MSCHAPv2."
  },

  /* ---------- Authentification, autorisation, protocoles (R2 à R9) ---------- */
  {
    question: "Pourquoi est-il dangereux d'autoriser un supplicant uniquement d'après l'identité qu'il déclare ?",
    correct: "Le réseau devient aussi sûr qu'un réseau ouvert",
    wrong: ["Le serveur RADIUS serait surchargé", "L'identité serait chiffrée deux fois", "Le port passerait en mode trunk"],
    explanation: "N'importe qui peut déclarer n'importe quelle identité. D'où R2 : il est fortement recommandé d'authentifier les supplicants."
  },
  {
    question: "Que recommande R3 sur l'autorisation des supplicants ?",
    correct: "Une liste exhaustive d'identités autorisées",
    wrong: ["Tout supplicant authentifié est autorisé", "Toutes les adresses MAC connues du switch", "Tous les utilisateurs de la bonne plage IP"],
    explanation: "On autorise à partir d'une liste précise et on vérifie que l'identité est la même pendant l'identification et l'authentification. La règle « tout supplicant authentifié est autorisé » n'est pas recommandée."
  },
  {
    question: "Authentification et autorisation, c'est pareil ?",
    correct: "Non : être authentifié ne veut pas dire être autorisé",
    wrong: ["Oui : ce sont deux noms de la même étape", "Non : l'autorisation se fait avant l'authentification", "Oui : le serveur ne fait que l'une des deux"],
    explanation: "On peut prouver son identité (certificat, mot de passe) sans avoir le droit d'accéder au réseau. L'authentification est nécessaire, mais pas suffisante."
  },
  {
    question: "Quelles propriétés doit avoir un protocole d'authentification, selon R5 ?",
    correct: "Crypto standard, authentification mutuelle, identité masquée",
    wrong: ["Mot de passe en clair, rapidité, compatibilité MD5", "Certificat client seul, sans vérifier le serveur", "Défi-réponse simple, sans tunnel ni chiffrement"],
    explanation: "Couche cryptographique standard, authentification mutuelle du supplicant et du serveur, et masquage de l'identité si le contexte le justifie. EAP-TLS, EAP-TTLS et PEAP récent peuvent respecter R5."
  },
  {
    question: "Lesquelles de ces méthodes ne respectent PAS R5 ?",
    correct: "EAP-MSCHAPv2 et EAP-MD5 utilisés seuls",
    wrong: ["EAP-TLS et EAP-TTLS (tunnel TLS)", "PEAP et EAP-TLS (avec certificats)", "EAP-TTLS et PEAP (méthodes tunnelées)"],
    explanation: "Ces méthodes « non encapsulées » (sans tunnel TLS) ne respectent pas R5. C'est pour ça que R6 demande de les interdire sur le serveur."
  },
  {
    question: "Que demande R6 au serveur RADIUS ?",
    correct: "Interdire explicitement les méthodes non encapsulées",
    wrong: ["Accepter toutes les méthodes EAP pour la compatibilité", "N'accepter que EAP-MD5 pour aller plus vite", "Désactiver le tunnel TLS de PEAP"],
    explanation: "Le serveur doit refuser EAP-MD5 et EAP-MSCHAPv2 utilisés seuls, pour ne pas dégrader la sécurité du système."
  },
  {
    question: "Pourquoi interdire MSCHAPv2 « nu » même si l'on utilise PEAP-MSCHAPv2 ?",
    correct: "Un faux point d'accès pourrait relayer l'échange nu",
    wrong: ["Parce que MSCHAPv2 est incompatible avec Windows", "Parce qu'il consomme trop de bande passante", "Parce que la borne ne sait pas le chiffrer"],
    explanation: "Si une méthode existe en version nue et en version encapsulée, un attaquant qui se fait passer pour un point d'accès récupère l'échange nu du supplicant et le relaie dans un tunnel qu'il a monté avec le serveur. Il obtient l'accès."
  },
  {
    question: "En WPA2-Enterprise, comment la borne obtient-elle la clé de chiffrement d'un utilisateur ?",
    correct: "Le serveur la lui envoie dans l'Access-Accept",
    wrong: ["L'administrateur la saisit sur la borne", "Elle est calculée à partir du SSID", "Le supplicant la donne dans son identité EAP"],
    explanation: "La clé est négociée entre le supplicant et le serveur pendant l'authentification, puis transmise à la borne dans l'Access-Accept. Pas besoin de saisir de clé sur la borne."
  },
  {
    question: "En WPA2-Enterprise, la clé de chiffrement est-elle la même pour tous les utilisateurs ?",
    correct: "Non : chaque supplicant a sa propre clé",
    wrong: ["Oui : c'est la clé calculée à partir du SSID", "Oui : elle ne change qu'une fois par jour", "Non : chaque borne a une clé pour ses clients"],
    explanation: "Chaque supplicant a sa clé, indépendante des autres et renouvelée au moins à chaque connexion. C'est ce qui cloisonne les utilisateurs, contrairement au PSK."
  },
  {
    question: "Que recommande R7 pour un réseau sans fil ?",
    correct: "Déployer un réseau WPA2-Enterprise",
    wrong: ["Déployer un réseau WPA2-Personal", "Déployer un réseau ouvert avec portail", "Déployer un réseau WEP avec filtrage MAC"],
    explanation: "Le WPA2-Enterprise permet de contrôler l'authentification de chaque supplicant indépendamment et d'avoir une cryptographie robuste. (En 2026, l'ANSSI recommande en priorité le WPA3-Enterprise.)"
  },
  {
    question: "Que demande R8 pour TLS ?",
    correct: "Une version récente et une suite avec confidentialité persistante",
    wrong: ["TLS 1.0, pour rester compatible avec les vieux postes", "Une suite sans échange de clés, pour aller plus vite", "Le même certificat pour tous les serveurs et clients"],
    explanation: "Avec la confidentialité persistante (PFS, Perfect Forward Secrecy), la compromission d'une clé privée ne permet pas de déchiffrer les connexions passées."
  },
  {
    question: "Que garantit la confidentialité persistante (PFS) ?",
    correct: "Une clé privée volée ne déchiffre pas les sessions passées",
    wrong: ["Le mot de passe de l'utilisateur n'expire jamais", "Le serveur RADIUS reste disponible en cas de panne", "Les certificats se renouvellent tout seuls"],
    explanation: "Chaque session a des clés éphémères. Même si un attaquant vole plus tard la clé privée du serveur, les échanges qu'il a enregistrés restent illisibles."
  },
  {
    question: "Que demande R4 sur les secrets d'authentification ?",
    correct: "Protéger leur confidentialité et leur intégrité partout",
    wrong: ["Les afficher sur l'interface pour les vérifier", "Les sauvegarder en clair pour les restaurer", "Les partager entre tous les équipements"],
    explanation: "Mots de passe, clés privées… sur le serveur, les clients et les supplicants. Un attaquant qui a un accès physique à un équipement peut tenter d'en extraire les secrets."
  },

  /* ---------- Serveur et réseau de confiance (R10 à R16) ---------- */
  {
    question: "Où installer le serveur RADIUS, selon R10 ?",
    correct: "Sur une machine dédiée, ou un hyperviseur de même niveau",
    wrong: ["Sur le contrôleur de domaine, pour simplifier", "Sur un point d'accès Wi-Fi, près des clients", "Sur le poste de l'administrateur réseau"],
    explanation: "Machine physique dédiée, ou socle virtualisé qui n'héberge que des services de même exposition et de mêmes besoins de sécurité. Avec R11, le système doit en plus être durci."
  },
  {
    question: "Pourquoi la compromission du serveur RADIUS est-elle si grave ?",
    correct: "Les identifiants de tous peuvent fuiter",
    wrong: ["Elle coupe uniquement le Wi-Fi invité", "Elle oblige à racheter toutes les bornes", "Elle change le SSID de tous les réseaux"],
    explanation: "Avec des méthodes par mot de passe, le serveur accède aux mots de passe (ou à leurs empreintes). Et en Wi-Fi, un attaquant près d'une borne peut dialoguer avec lui. D'où R10 et R11."
  },
  {
    question: "Combien de serveurs RADIUS faut-il au minimum, selon R12 ?",
    correct: "Deux",
    wrong: ["Un seul", "Trois", "Un par borne"],
    explanation: "La plupart des switchs et bornes permettent de déclarer deux serveurs. Il faut aussi doubler ce dont le serveur dépend (annuaire, base de données)."
  },
  {
    question: "Que recommande R13 pour le réseau de confiance ?",
    correct: "Un réseau dédié, séparé des utilisateurs et de l'administration",
    wrong: ["Le même VLAN que les utilisateurs, pour simplifier", "Le réseau Wi-Fi invité, isolé d'Internet", "Le réseau d'administration du système d'information"],
    explanation: "Câblage distinct ou VLAN dédié : seuls les clients (switchs, bornes) doivent pouvoir joindre le service RADIUS. Aucun flux utilisateur ne doit y passer."
  },
  {
    question: "Quelle fonction cryptographique protège l'intégrité des messages RADIUS ?",
    correct: "MD5, avec le secret partagé",
    wrong: ["AES-256, avec le certificat du serveur", "SHA-256, avec la clé Wi-Fi", "RSA, avec la clé publique du client"],
    explanation: "Les champs Message-Authenticator et Authenticator sont calculés avec le secret partagé et MD5, une primitive peu sûre et non conforme aux recommandations de l'ANSSI."
  },
  {
    question: "Quelles règles R14 fixe-t-elle pour les secrets partagés RADIUS ?",
    correct: "Un secret différent par client, aléatoire, d'au moins 22 caractères",
    wrong: ["Un même secret pour toutes les bornes, de 8 caractères", "Le mot de passe administrateur réutilisé comme secret", "Un secret par site, changé seulement en cas de panne"],
    explanation: "Un secret par client (switch ou borne), aléatoire, d'au moins 22 caractères imprimables, dont l'usage est supervisé et qui est renouvelé régulièrement, et immédiatement si une anomalie est détectée."
  },
  {
    question: "Pourquoi l'ANSSI demande-t-elle au moins 22 caractères pour un secret partagé ?",
    correct: "22 caractères parmi 62 donnent environ 128 bits",
    wrong: ["C'est la longueur maximale acceptée par RADIUS", "C'est la longueur d'une adresse MAC en hexadécimal", "C'est la taille du champ Ethertype d'EAPoL"],
    explanation: "Majuscules, minuscules et chiffres = 62 caractères possibles. Chaque caractère vaut log2(62) ≈ 5,95 bits, donc 22 caractères ≈ 131 bits : au moins 128 bits d'entropie."
  },
  {
    question: "En Wi-Fi, quelle information très sensible traverse le réseau de confiance sans être chiffrée ?",
    correct: "La clé maîtresse envoyée par le serveur à la borne",
    wrong: ["Le SSID du réseau Wi-Fi de l'entreprise", "L'adresse MAC du point d'accès", "Le numéro du canal radio utilisé"],
    explanation: "Son intégrité est protégée par le secret partagé, mais pas sa confidentialité. Un attaquant qui écoute le réseau de confiance peut la récupérer et déchiffrer le trafic du supplicant."
  },
  {
    question: "Que demande R15 ?",
    correct: "Protéger physiquement le réseau de confiance",
    wrong: ["Chiffrer le Wi-Fi invité avec WPA3-Personal", "Doubler le serveur DHCP du réseau utilisateurs", "Placer le serveur RADIUS dans le Wi-Fi invité"],
    explanation: "Équipements et câbles du réseau de confiance doivent être protégés contre les intrusions. R15+ ajoute : authentifier les clients avant qu'ils accèdent au réseau de confiance."
  },
  {
    question: "Quels protocoles le guide cite-t-il pour protéger les échanges RADIUS (R15++) ?",
    correct: "RadSec (TLS), DTLS ou IPsec",
    wrong: ["Telnet, FTP ou HTTP", "WEP, WPA ou WPS", "ARP, ICMP ou DHCP"],
    explanation: "RadSec protège RADIUS avec TLS, DTLS protège les paquets UDP de RADIUS, et la RFC 3579 recommande IPsec. Aucun ne s'est imposé partout, mais il faut en utiliser un si possible."
  },
  {
    question: "Que faut-il faire quand les flux RADIUS passent par des réseaux non maîtrisés (sites reliés par Internet) ?",
    correct: "Les protéger obligatoirement, par exemple dans un tunnel",
    wrong: ["Rien, RADIUS est déjà chiffré de bout en bout", "Les passer en TCP pour qu'ils soient fiables", "Supprimer le secret partagé pour simplifier"],
    explanation: "Serveur sur un site central et clients sur des sites satellites reliés par Internet ou des liens loués : la protection des flux devient nécessaire (IPsec, TLS…)."
  },
  {
    question: "Pourquoi la journalisation est-elle si utile dans une architecture 802.1X (R16) ?",
    correct: "Normalement il n'y a pas d'erreur : chacune est suspecte",
    wrong: ["Elle remplace l'authentification des utilisateurs", "Elle accélère l'ouverture des ports", "Elle permet de se passer du secret partagé"],
    explanation: "En fonctionnement nominal, l'architecture ne génère pas de messages d'erreur. Surveiller les journaux permet donc de détecter les comportements suspects et de réagir."
  },

  /* ---------- VLAN (R17 et R17-) ---------- */
  {
    question: "Quelle affectation de VLAN l'ANSSI recommande-t-elle en priorité (R17) ?",
    correct: "L'affectation statique",
    wrong: ["L'affectation dynamique par RADIUS", "L'affectation selon l'adresse IP", "Aucun VLAN du tout"],
    explanation: "L'affectation statique de VLAN, combinée à l'authentification des supplicants, reste la méthode la plus efficace pour la sécurité du réseau."
  },
  {
    question: "Pourquoi l'affectation dynamique de VLAN pose-t-elle un problème de sécurité ?",
    correct: "Le numéro de VLAN voyage dans un champ RADIUS non protégé",
    wrong: ["Elle oblige à utiliser le chiffrement WEP", "Elle désactive l'authentification EAP", "Elle empêche le chiffrement du Wi-Fi"],
    explanation: "Un attaquant qui accède au serveur ou au réseau de confiance peut modifier ce champ et changer le VLAN de chaque supplicant. En plus, la configuration des switchs devient dynamique, source de dysfonctionnements."
  },
  {
    question: "À quelles conditions le VLAN dynamique est-il acceptable (R17-) ?",
    correct: "VLAN utilisateurs, avec une liste blanche sur le client",
    wrong: ["Pour tous les VLAN, administration comprise", "Uniquement si le serveur RADIUS est sous Windows", "Pour les VLAN d'administration seulement"],
    explanation: "Si le statique n'est pas possible et que les switchs ou bornes filtrent localement les VLAN attribuables, le VLAN dynamique d'utilisateurs vaut mieux que pas de VLAN du tout."
  },
  {
    question: "Quels VLAN ne doivent JAMAIS être attribués dynamiquement ?",
    correct: "Les VLAN d'administration",
    wrong: ["Les VLAN utilisateurs", "Les VLAN invités", "Les VLAN de téléphonie"],
    explanation: "R17- est clair : les VLAN d'administration ne sont jamais affectés dynamiquement. Le filtrage local (liste blanche) limite les dégâts si le serveur est compromis."
  },
  {
    question: "Pourquoi activer le VLAN dynamique sur tous les ports est-il une mauvaise pratique ?",
    correct: "Le serveur RADIUS, peu protégé, devient critique",
    wrong: ["Cela oblige à installer un serveur DHCP par VLAN", "Cela limite le débit des ports à 10 Mbit/s", "Cela empêche les utilisateurs de se déplacer"],
    explanation: "Le serveur porterait un rôle critique alors que ses protocoles de communication sont peu sécurisés. La configuration des switchs deviendrait aussi dynamique, avec un risque de perte de maîtrise."
  },
  {
    question: "Le VLAN (802.1Q) suffit-il à garantir une sécurité optimale ?",
    correct: "Non : il est moins sûr qu'un cloisonnement physique ou chiffré",
    wrong: ["Oui : il chiffre le trafic de chaque VLAN séparément", "Oui : il empêche toute écoute du réseau local", "Non : il ne fonctionne qu'avec les réseaux Wi-Fi"],
    explanation: "Le VLAN sépare les équipements dès le niveau 2, ce qui aide. Mais il ne protège pas seul contre l'écoute ou les attaques actives, et ne vaut pas une séparation physique ou cryptographique."
  },
  {
    question: "Sur quels critères le serveur peut-il choisir le VLAN d'un supplicant ?",
    correct: "Identifiant, adresse de la borne, port ou nom du réseau Wi-Fi",
    wrong: ["Uniquement la marque de la carte réseau du poste", "Uniquement l'heure à laquelle le poste se connecte", "La version du système d'exploitation du poste"],
    explanation: "Le guide cite l'identifiant de l'utilisateur, l'adresse IP du switch ou de la borne, le numéro de port et le nom du réseau sans fil (SSID)."
  },

  /* ---------- Limites de 802.1X (R18 à R21) ---------- */
  {
    question: "Quel est le risque d'un hub branché derrière un port 802.1X déjà authentifié ?",
    correct: "Les autres appareils du hub profitent de l'ouverture du port",
    wrong: ["Le hub bloque l'authentification de tous les postes", "Le serveur RADIUS s'arrête de fonctionner", "Le port passe en mode trunk automatiquement"],
    explanation: "C'est le supplicant qui ouvre le port, puis tout ce qui est branché sur le hub passe aussi. Il faut agir au niveau 2."
  },
  {
    question: "Quelle parade R18 propose-t-elle contre les hubs et switchs branchés sur un port ?",
    correct: "N'autoriser qu'une seule adresse MAC par port",
    wrong: ["Interdire les câbles de plus de 10 mètres", "Désactiver EAPoL sur tous les ports", "Mettre tous les ports dans le VLAN 1"],
    explanation: "Un seul équipement peut alors communiquer par port. Si c'est l'adresse MAC du supplicant, il est le seul à avoir accès au réseau."
  },
  {
    question: "Comment fonctionne le boîtier pirate placé entre le poste et la prise réseau ?",
    correct: "Il relaie l'EAPoL du vrai poste et fait passer un autre appareil",
    wrong: ["Il casse le chiffrement AES du lien filaire", "Il vole le certificat du serveur RADIUS", "Il remplace le switch par un point d'accès Wi-Fi"],
    explanation: "Le poste légitime s'authentifie normalement, et le boîtier redirige le reste du trafic vers l'appareil de l'attaquant. Ce matériel coûte peu cher et est bien documenté."
  },
  {
    question: "Quelle technologie permet de contrer ce boîtier pirate ?",
    correct: "MACsec, le chiffrement du lien filaire",
    wrong: ["Le VLAN dynamique par RADIUS", "Le WPS avec un code PIN", "Le BSS Coloring du Wi-Fi 6"],
    explanation: "MACsec chiffre et authentifie les trames entre le supplicant et le switch : le port physique est ouvert, mais seul un port virtuel qui n'accepte que les trames chiffrées transmet le trafic. Sans MACsec, aucune parade simple."
  },
  {
    question: "Pourquoi MACsec n'est-il pas la solution partout, selon le guide ?",
    correct: "Il est encore rarement implémenté",
    wrong: ["Il est interdit par l'ANSSI", "Il ne fonctionne qu'en Wi-Fi", "Il divise le débit par deux"],
    explanation: "En 2018, MACsec restait peu implémenté côté supplicants et côté clients. Le guide ne le traite donc pas en détail."
  },
  {
    question: "Que recommande R19 face à un appareil illégitime qui a réussi à se connecter ?",
    correct: "Cloisonner, superviser et authentifier l'accès aux services",
    wrong: ["Couper tout le réseau à chaque nouvel appareil", "Remplacer les switchs par des hubs", "Passer tous les postes en Wi-Fi"],
    explanation: "L'appareil pirate peut émettre des trames, mais s'il doit s'authentifier sur chaque service (TLS, Kerberos, tunnel IPsec vers une passerelle…), il n'accède pas à grand-chose."
  },
  {
    question: "Pourquoi séparer strictement le réseau de ToIP du réseau bureautique (R20) ?",
    correct: "Les téléphones s'authentifient seuls, sans utilisateur",
    wrong: ["Les téléphones IP ne savent pas gérer l'IPv4", "La voix ne peut pas transiter dans un VLAN", "Les téléphones consomment trop d'énergie PoE"],
    explanation: "Les équipements qui s'authentifient automatiquement donnent un accès même sans utilisateur. Si la ToIP partage le réseau bureautique, un attaquant accède à tous ses services. R20 : limiter au strict nécessaire."
  },
  {
    question: "Quel intérêt y a-t-il à séparer les services offerts après l'authentification automatique du poste et ceux offerts après celle de l'utilisateur ?",
    correct: "Un attaquant n'aurait que les mises à jour, pas les applications métier",
    wrong: ["Les postes démarreraient plus rapidement", "Les utilisateurs n'auraient plus besoin de mot de passe", "Le serveur RADIUS consommerait moins de mémoire"],
    explanation: "Le poste s'authentifie seul pour recevoir les mises à jour la nuit. Si un attaquant profite de cette authentification, il n'atteint que ces services, pas les applications métier."
  },
  {
    question: "Quelle est la limite intrinsèque de 802.1X (R21) ?",
    correct: "Un poste légitime transformé en routeur contourne la protection",
    wrong: ["802.1X ne fonctionne pas avec les switchs Cisco", "802.1X empêche l'utilisation du DHCP", "802.1X ne peut pas être journalisé"],
    explanation: "Si le supplicant fait du routage (niveau 3), il peut faire passer d'autres appareils derrière lui. Il est donc indispensable de maîtriser la configuration des postes légitimes."
  },

  /* ---------- Supplicants ---------- */
  {
    question: "Quel supplicant utilisent Linux et Android ?",
    correct: "wpa_supplicant",
    wrong: ["hostapd", "dhclient", "iwconfig"],
    explanation: "wpa_supplicant gère le filaire et le sans fil, avec EAP-TLS, EAP-TTLS-MSCHAPv2 et PEAP-MSCHAPv2. Les outils graphiques de Linux en sont des interfaces. (hostapd, c'est le côté point d'accès.)"
  },
  {
    question: "Sous Windows, quel service gère l'authentification 802.1X sur un réseau filaire ?",
    correct: "Configuration automatique de réseau câblé",
    wrong: ["Service de configuration automatique WLAN", "Client DHCP", "Service de stratégie de groupe"],
    explanation: "Piège : ce service n'est pas démarré par défaut. En Wi-Fi, c'est le « Service de configuration automatique WLAN », démarré automatiquement dès qu'il y a une carte sans fil."
  },
  {
    question: "Quelles méthodes le supplicant intégré à Windows 7 prend-il en charge ?",
    correct: "EAP-TLS et PEAP",
    wrong: ["EAP-TTLS et EAP-MD5", "EAP-SIM et EAP-AKA", "LEAP et EAP-FAST"],
    explanation: "Windows 7 : EAP-TLS et PEAP (avec EAP-TLS ou EAP-MSCHAPv2 comme méthode interne). Windows 8 et plus récents ajoutent EAP-TTLS."
  },
  {
    question: "Depuis quelle version Windows prend-il en charge EAP-TTLS nativement ?",
    correct: "Windows 8",
    wrong: ["Windows XP", "Windows 7", "Windows 11"],
    explanation: "Windows 8 et suivants ajoutent EAP-TTLS avec plusieurs méthodes internes (MSCHAPv2, EAP-TLS, EAP-MSCHAPv2)."
  },
  {
    question: "Sur iOS, que faut-il avant de configurer EAP-TLS ?",
    correct: "Un certificat déjà installé sur le téléphone",
    wrong: ["Un compte Microsoft lié au téléphone", "Un SSID caché sur le point d'accès", "Le WPS activé sur la borne Wi-Fi"],
    explanation: "iOS 8 et plus gèrent EAP-TLS, PEAP-MSCHAPv2 et EAP-TTLS-MSCHAPv2. Pour EAP-TLS, le certificat de connexion doit être présent avant."
  },

  /* ---------- Cas d'usage et arbre de décision (R22 à R27) ---------- */
  {
    question: "Selon l'arbre de décision du guide, faut-il 802.1X pour un réseau sans fil ?",
    correct: "Oui, toujours (R22)",
    wrong: ["Non, le WPA2-PSK suffit", "Seulement au-delà de 100 utilisateurs", "Seulement pour le Wi-Fi invité"],
    explanation: "En Wi-Fi personnel (PSK), tous les équipements peuvent déchiffrer les flux des autres et l'authentification d'un équipement n'est pas garantie. WPA2-Enterprise (802.1X) cloisonne les flux avec des clés indépendantes."
  },
  {
    question: "Réseau filaire, locaux sûrs, branchements fixes : que faut-il au minimum (R23) ?",
    correct: "Une seule adresse MAC par port",
    wrong: ["Rien, puisque les locaux sont sûrs", "802.1X et VLAN dynamique partout", "Désactiver tous les ports du switch"],
    explanation: "Aucun individu malveillant ne peut atteindre le réseau : 802.1X n'est pas indispensable. Mais limiter les adresses MAC protège d'un utilisateur qui se trompe de prise."
  },
  {
    question: "Pourquoi les prises brassées à l'avance mais pas encore utilisées sont-elles dangereuses ?",
    correct: "Le premier appareil branché sera accepté",
    wrong: ["Elles reçoivent trop de courant PoE", "Elles passent toutes seules en mode trunk", "Elles créent des boucles de broadcast"],
    explanation: "Avec un apprentissage dynamique des adresses MAC, le switch n'a encore rien appris : le premier appareil branché est autorisé. Solutions : désactiver l'apprentissage automatique ou déployer 802.1X."
  },
  {
    question: "Pour des prises en libre accès aux collaborateurs, que recommande R24 ?",
    correct: "802.1X avec affectation dynamique de VLAN",
    wrong: ["Une adresse MAC fixe sur chaque prise", "Un VLAN statique unique pour tout le monde", "Aucune protection, les collègues sont de confiance"],
    explanation: "Les appareils changent sans arrêt : une MAC par port ou un VLAN statique ne conviennent pas. 802.1X avec VLAN dynamique (R17-) donne la souplesse tout en limitant l'accès aux postes authentifiés."
  },
  {
    question: "Si des prises non surveillées sont accessibles à des personnes malveillantes, que recommande R25 ?",
    correct: "Déployer 802.1X pour n'accepter que des équipements authentifiés",
    wrong: ["Désactiver l'auto-négociation de vitesse", "Remplacer ces prises par un Wi-Fi ouvert", "Mettre ces prises dans le VLAN d'administration"],
    explanation: "Exemple du guide : dans les salles de réunion, certaines prises restent libres pour les visiteurs, et d'autres, bien identifiées, ne donnent accès au réseau de l'entreprise qu'après authentification."
  },
  {
    question: "Si un attaquant peut accéder un moment à un équipement déjà authentifié, que recommande le guide ?",
    correct: "Inspecter les câbles et appliquer R18, R19 et R20",
    wrong: ["Rien, car 802.1X bloque déjà ce cas", "Passer à la méthode EAP-MD5 partout", "Activer le VLAN dynamique sur tous les ports"],
    explanation: "Sans MACsec, 802.1X ne contre pas ce cas. R26 : inspection visuelle régulière des câbles. R27 : une MAC par port, cloisonnement et supervision, services restreints en authentification automatique."
  },
  {
    question: "Selon le guide, que faut-il vérifier avant tout déploiement de 802.1X ?",
    correct: "Que le gain de sécurité vaut le coût",
    wrong: ["Que tous les postes tournent sous Windows", "Que le réseau compte plus de 500 prises", "Que le fournisseur d'accès l'autorise"],
    explanation: "802.1X demande une infrastructure potentiellement complexe, et certains scénarios le contournent. Le chapitre 5 aide à décider selon le cas d'usage."
  },

  /* ---------- Ton TP face au guide ---------- */
  {
    question: "Dans le TP, le client était réglé pour ne pas valider le certificat du serveur. Qu'en dit l'ANSSI ?",
    correct: "À proscrire : risque de faux point d'accès",
    wrong: ["C'est conseillé pour aller plus vite", "C'est obligatoire avec PEAP-MSCHAPv2", "C'est sans risque si le SSID est caché"],
    explanation: "C'était acceptable pour un TP, pas en production : sans vérification du certificat, un faux point d'accès avec un faux serveur peut récupérer les échanges d'authentification."
  },
  {
    question: "Le TP utilise un seul serveur NPS. Que demande l'ANSSI ?",
    correct: "Au moins deux serveurs, pour la disponibilité",
    wrong: ["Un serveur par point d'accès", "Un serveur Diameter de secours", "Aucun serveur, la borne suffit"],
    explanation: "R12 : si le seul serveur tombe, plus personne ne peut se connecter. La plupart des bornes (UniFi compris) acceptent deux serveurs RADIUS."
  },
  {
    question: "Le TP attribue le VLAN par RADIUS (attributs Tunnel). Comment l'ANSSI juge-t-elle ce choix ?",
    correct: "Acceptable pour des VLAN utilisateurs filtrés",
    wrong: ["Interdit dans tous les cas", "Obligatoire pour tous les VLAN", "Conseillé pour le VLAN d'administration"],
    explanation: "R17- : acceptable pour des VLAN utilisateurs si le switch ou la borne filtre les VLAN autorisés (liste blanche). Le VLAN statique (R17) reste préférable, et jamais de VLAN d'administration dynamique."
  },
  {
    question: "Dans le TP, isoler le Wi-Fi invité avec iptables suit quelle logique de l'ANSSI ?",
    correct: "Un Wi-Fi invité isolé, avec un filtrage entre les VLAN",
    wrong: ["Un Wi-Fi invité relié au réseau interne", "Un SSID caché pour les invités", "Un mot de passe commun à tous les réseaux"],
    explanation: "Les invités n'ont accès à aucune ressource interne et un équipement de filtrage contrôle les échanges entre réseaux : c'est exactement ce que recommandent la note de 2013 et les essentiels 2026."
  }
]);
