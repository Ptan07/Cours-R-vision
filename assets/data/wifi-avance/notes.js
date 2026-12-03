/* Notes de synthèse : documents ANSSI (Wi-Fi 2013, essentiels 2026, guide 802.1X 2018) et livre blanc Cisco sur le Wi-Fi 6 */
RC.registerNotes("wifi-avance", {
  intro: "La synthèse des documents de référence du module : les recommandations de l'ANSSI pour sécuriser le Wi-Fi et déployer 802.1X, et le livre blanc de Cisco sur le Wi-Fi 6. Chaque note se termine par un lien vers son QCM.",
  notes: [
    /* ======================================================================
       Vue d'ensemble
       ====================================================================== */
    {
      id: "synthese",
      titre: "Vue d'ensemble",
      source: "Synthèse des 4 documents",
      resume: "L'idée générale, le rôle de chaque document et les 10 points à retenir.",
      sections: [
        {
          id: "fil-rouge",
          titre: "Le fil rouge",
          blocs: [
            { type: "p", text: "Le Wi-Fi passe par la **radio** : n'importe qui à portée peut écouter. Les trois documents de l'ANSSI expliquent comment s'en protéger, et le document de Cisco parle d'autre chose : les **performances**, avec le Wi-Fi 6." },
            { type: "steps", items: [
              "**Chiffrer** le lien radio (WPA2 AES-CCMP au minimum, WPA3 de préférence).",
              "**Authentifier** chaque personne ou chaque appareil (802.1X avec EAP et un serveur RADIUS).",
              "**Cloisonner** : un VLAN par usage, un Wi-Fi invité isolé, un pare-feu entre les réseaux.",
              "**Surveiller** : journaux centralisés, supervision, mises à jour."
            ] },
            { type: "p", text: "Les trois documents de l'ANSSI montrent aussi l'évolution dans le temps : en 2013 le WPA2 est jugé « particulièrement robuste », en 2026 l'ANSSI recommande en priorité le **WPA3**." }
          ]
        },
        {
          id: "documents",
          titre: "Les 4 documents en un coup d'œil",
          blocs: [
            { type: "table", head: ["Document", "Auteur, date", "Sujet"], rows: [
              ["Recommandations de sécurité relatives aux réseaux Wi-Fi (note technique)", "ANSSI, 2013", "Les risques du Wi-Fi, 23 recommandations, et une annexe technique (WEP, WPA, WPA2, WPS)"],
              ["Recommandations de déploiement du protocole 802.1X (ANSSI-PA-043)", "ANSSI, 2018", "Le guide de référence de 802.1X : architecture, méthodes EAP, serveur RADIUS, limites, cas d'usage (27 recommandations)"],
              ["Les essentiels : sécurisation des réseaux Wi-Fi", "ANSSI, août 2026", "Une vingtaine de bonnes pratiques à jour (WPA3 recommandé)"],
              ["IEEE 802.11ax : la sixième génération de Wi-Fi", "Cisco, 2018 (mis à jour en 2020)", "Les technologies du Wi-Fi 6 et ses gains"]
            ] }
          ]
        },
        {
          id: "dix-points",
          titre: "À retenir en 10 points",
          blocs: [
            { type: "steps", items: [
              "Le Wi-Fi s'écoute facilement : **chiffrer, authentifier, cloisonner, surveiller**.",
              "**WEP et WPA (TKIP) sont à bannir.** WPA2 (AES-CCMP) est admis avec PMF. **WPA3 est recommandé.**",
              "**En PSK, tous les utilisateurs peuvent se déchiffrer entre eux.** En Entreprise, chaque utilisateur a sa propre clé.",
              "**Désactiver WPS**, changer le SSID par défaut, ne pas le cacher, éviter le mode mixte WPA2/WPA3.",
              "802.1X = port fermé (seul l'EAPoL passe), authentification, puis port ouvert. Il faut un serveur RADIUS **toujours disponible**.",
              "Méthodes : **EAP-TLS** (sûr, avec PKI), **PEAP** (correct). **EAP-MD5 et MSCHAPv2 seuls sont à interdire.** Le client doit **toujours vérifier le certificat du serveur**.",
              "**Serveur RADIUS** dédié, durci et doublé. Réseau de confiance séparé. **Un secret de 22 caractères ou plus par borne.**",
              "**VLAN statique** de préférence ; VLAN dynamique seulement pour les utilisateurs, avec une liste blanche, et jamais pour l'administration.",
              "Limites de 802.1X : hubs (une seule MAC par port), boîtiers pirates (MACsec), appareils qui s'authentifient seuls (services restreints).",
              "Wi-Fi 6 : **OFDMA et MU-MIMO montant** planifiés par la borne, 1024-QAM, BSS Coloring et TWT : plus efficace quand il y a beaucoup d'appareils."
            ] }
          ]
        }
      ]
    },

    /* ======================================================================
       ANSSI : sécuriser un réseau Wi-Fi (note 2013 + essentiels 2026)
       ====================================================================== */
    {
      id: "anssi-wifi",
      titre: "Sécuriser un réseau Wi-Fi",
      source: "ANSSI · note technique (2013) et Les essentiels (août 2026)",
      resume: "Risques, chiffrement de WEP à WPA3, PSK, WPA-Entreprise, WPS et toutes les bonnes pratiques.",
      quiz: "anssi-wifi",
      sections: [
        {
          id: "risques",
          titre: "Pourquoi le Wi-Fi est risqué",
          blocs: [
            { type: "p", text: "Si quelqu'un compromet un réseau Wi-Fi, il voit **tout le trafic** qui y passe. Il peut aussi s'en servir comme **tremplin** pour attaquer les postes, les serveurs et les équipements du réseau interne. Des outils gratuits rendent l'écoute très facile, sans compétence particulière." },
            { type: "p", text: "Début 2013, **près de la moitié** des réseaux Wi-Fi n'utilisaient aucun chiffrement, ou un chiffrement obsolète. Et la première norme 802.11 (1997) n'avait **aucune** protection cryptographique." },
            { type: "p", text: "La sécurité d'un réseau Wi-Fi dépend de cinq choses :" },
            { type: "list", items: [
              "**La portée du signal** : environ 100 m prévus en ligne directe, mais bien plus avec un récepteur sensible et une antenne à fort gain. En France, l'émission est limitée à **100 mW PIRE**.",
              "**L'authentification** : identifier chaque utilisateur de façon sûre.",
              "**Le chiffrement** : il découle souvent de l'authentification.",
              "**L'administration et la supervision** des bornes et des terminaux.",
              "**Le reste de la configuration** des points d'accès."
            ] },
            { type: "retenir", items: [
              "Si le Wi-Fi ne répond à aucun besoin concret, mieux vaut s'en passer.",
              "Ne jamais sous-estimer la zone de couverture, même avec une borne isolée."
            ] }
          ]
        },
        {
          id: "terminal",
          titre: "Les faiblesses du terminal",
          blocs: [
            { type: "list", items: [
              "**Le terminal se trahit tout seul.** Une interface Wi-Fi allumée envoie des **probe requests** : son adresse MAC révèle le fabricant et le modèle, et en connexion automatique, elle cherche les SSID qu'elle connaît. On apprend donc où elle se connecte d'habitude.",
              "**Les pilotes sont des cibles.** Le microcode de la puce et le pilote tournent avec **les plus hauts privilèges** : une faille compromet toute la machine (ou la borne).",
              "**Le Wi-Fi ne suffit pas pour les données sensibles** (classifiées, confidentielles, critiques pour une infrastructure) : mieux vaut le **filaire**, sinon un chiffrement en plus (**IPsec** ou **TLS**)."
            ] },
            { type: "p", text: "La **politique de sécurité Wi-Fi** découle d'une analyse de risques et doit être **validée au plus haut niveau** (la direction). Elle doit rester **réaliste**, sinon les utilisateurs la contournent." }
          ]
        },
        {
          id: "chiffrement",
          titre: "Chiffrement : de WEP à WPA3",
          blocs: [
            { type: "table", head: ["Protocole", "Chiffrement", "Verdict"], rows: [
              ["**WEP**", "RC4 mal utilisé", "Clé cassée en **moins d'une minute**. À interdire."],
              ["**WPA**", "TKIP (RC4 avec une initialisation revue)", "Transitoire, aujourd'hui **obsolète**"],
              ["**WPA2**", "**AES-CCMP** (chiffrement par bloc)", "Robuste. Admis en Entreprise **avec PMF**."],
              ["**WPA3**", "—", "**Recommandé en 2026** (WPA3-Enterprise, ou WPA3-Personal)"]
            ] },
            { type: "p", text: "Les défauts du **WEP** : pas d'authentification efficace, pas de renouvellement automatique des clés, RC4 mal initialisé, et aucune séparation entre les utilisateurs d'une même borne. TKIP, AES-CCMP, PSK et Entreprise sont tous définis dans la norme **802.11i**." },
            { type: "p", text: "Les modes jugés robustes en 2026 : **WPA3-Enterprise**, **WPA2-Enterprise** (sous condition) et **WPA3-Personal**." },
            { type: "list", items: [
              "En **WPA3-Enterprise** : uniquement des méthodes EAP **par certificats**, dont on vérifie la validité avant toute connexion (PKI).",
              "En **WPA2-Enterprise** : activer **PMF** (Protected Management Frames, 802.11w), qui protège les trames de gestion comme la désauthentification.",
              "**Éviter le mode mixte WPA3/WPA2** (transition) : les secrets peuvent être partagés entre les deux modes, et les terminaux WPA3 perdent en sécurité."
            ] }
          ]
        },
        {
          id: "psk",
          titre: "WPA-PSK : la clé partagée",
          blocs: [
            { type: "p", text: "Le PSK convient à **une borne seule** (chez un particulier), sans besoin de confidentialité entre les terminaux. Trois faiblesses à connaître :" },
            { type: "list", items: [
              "**Tous les abonnés d'un même réseau PSK peuvent déchiffrer le trafic des autres** : la clé est commune.",
              "**La clé de 256 bits est calculée à partir du mot de passe et du SSID.** Avec un SSID par défaut (fabricant, box), un attaquant utilise des **tables précalculées**. Il faut donc un SSID unique.",
              "**Le mot de passe doit être long** : une **vingtaine de caractères**, puisqu'il est enregistré et qu'on n'a pas à le retenir. On le change régulièrement et on contrôle à qui on le donne."
            ] },
            { type: "attention", text: "Un Wi-Fi **ouvert** n'est acceptable que s'il mène uniquement à une passerelle **VPN** (IPsec) : c'est alors le tunnel qui authentifie et chiffre." }
          ]
        },
        {
          id: "entreprise",
          titre: "WPA-Entreprise (802.1X et EAP)",
          blocs: [
            { type: "p", text: "Recommandé en entreprise. EAP sépare le protocole Wi-Fi de la méthode d'authentification. Il apporte trois choses :" },
            { type: "list", items: [
              "chaque connexion est **rattachée à une personne** authentifiée ;",
              "on peut **retirer l'accès d'une seule personne** (certificat ou compte révoqué) sans changer la clé de tout le monde ;",
              "le client **vérifie le certificat du serveur** : il ne se connecte qu'au vrai réseau de l'entreprise."
            ] },
            { type: "table", head: ["Méthode (note 2013)", "Certificats", "Remarque"], rows: [
              ["**EAP-TLS**", "Serveur **et** chaque utilisateur", "Le plus sûr, mais il faut une PKI (IGC)"],
              ["**EAP-TTLS**", "Serveur seulement", "Identifiant et mot de passe ; pas natif sous Windows en 2013"],
              ["**PEAP**", "Serveur seulement", "Comme TTLS, mais **natif sous Windows** (méthode du TP)"]
            ] },
            { type: "p", text: "En **Active Directory**, on déploie par **GPO** la configuration Wi-Fi et les certificats (auto-enrôlement) : les utilisateurs ne connaissent jamais les secrets. Ensuite, on n'accepte sur le SSID que les connexions **par certificat**." }
          ]
        },
        {
          id: "wps",
          titre: "WPS : à désactiver",
          blocs: [
            { type: "p", text: "Le WPS a été créé par la Wi-Fi Alliance pour configurer facilement le WPA2 sur des appareils sans vrai clavier. Sa méthode principale, le **code PIN**, se casse par force brute **en deux morceaux** : 4 chiffres, puis 3. Ça prend de quelques minutes à quelques heures." },
            { type: "attention", text: "Contrairement à l'attaque sur le WEP, l'attaque WPS **n'a pas besoin** qu'un appareil légitime soit connecté. On désactive aussi **UPnP** s'il ne sert pas." }
          ]
        },
        {
          id: "pratiques-terminal",
          titre: "Bonnes pratiques sur le terminal",
          blocs: [
            { type: "list", items: [
              "Éteindre le Wi-Fi et le partage de connexion quand on ne s'en sert pas.",
              "Désactiver la **connexion automatique** aux réseaux connus.",
              "Garder le système et les **pilotes** à jour.",
              "Bloquer les **connexions entrantes** avec le pare-feu local.",
              "Sur un réseau public (gare, hôtel, café) : toujours passer par le **VPN** de l'entreprise.",
              "Effacer les réseaux enregistrés avant de céder, reconditionner ou jeter un appareil.",
              "Ne **jamais** brancher de borne personnelle sur le réseau de l'entreprise."
            ] }
          ]
        },
        {
          id: "pratiques-bornes",
          titre: "Bonnes pratiques sur les bornes et l'architecture",
          blocs: [
            { type: "list", items: [
              "**WPA3-Enterprise** par certificats ; en WPA2-Enterprise, **PMF** ; pas de mode mixte.",
              "Désactiver **WPS** et **UPnP**.",
              "**Changer le SSID par défaut**, sans nom qui révèle l'activité ou des informations personnelles.",
              "**Ne pas cacher le SSID** : inutile, un terminal qui connaît un réseau caché diffuse son nom.",
              "N'accepter que les **terminaux maîtrisés** (enrôlés), pas les téléphones personnels.",
              "**Un VLAN par Wi-Fi**, séparé du filaire, avec un **pare-feu** entre les réseaux.",
              "**Un SSID par mode de sécurité** : par exemple « Postes de travail » en WPA3-Enterprise et « IoT » en WPA2-Enterprise pour les automates qui ne gèrent pas WPA3.",
              "**Wi-Fi invité dédié et isolé**, sans accès au réseau interne, idéalement en **Private VLAN isolated** (les invités ne se voient pas entre eux).",
              "Limiter la couverture avec des **antennes directives** et le réglage de la **puissance**."
            ] }
          ]
        },
        {
          id: "administration",
          titre: "Administration",
          blocs: [
            { type: "list", items: [
              "Administrer uniquement en **HTTPS** ou **SSH**, depuis un **réseau d'administration dédié**.",
              "Changer **tous les secrets par défaut** (Wi-Fi, certificats, administration) pour des secrets robustes.",
              "Diffuser les secrets au seul personnel autorisé, les changer régulièrement, et **sans délai** en cas de compromission.",
              "Mises à jour **rapides** des bornes, contrôleurs, pilotes et terminaux.",
              "Envoyer les **journaux** vers une supervision centrale. Pour un Wi-Fi public, la loi impose de **conserver les données de connexion** (voir la CNIL)."
            ] }
          ]
        },
        {
          id: "r-note",
          titre: "Les 23 recommandations de la note (2013)",
          blocs: [
            { type: "table", head: ["N°", "En une ligne"], rows: [
              ["R1", "N'activer le Wi-Fi que quand on s'en sert"],
              ["R2", "Désactiver l'association automatique aux réseaux connus"],
              ["R3", "Système et pilotes Wi-Fi toujours à jour"],
              ["R4", "Éviter les réseaux inconnus ou pas de confiance"],
              ["R5", "Pare-feu local : bloquer les connexions entrantes en Wi-Fi"],
              ["R6", "Respecter la politique de sécurité de l'entité"],
              ["R7", "Pas de borne personnelle sur le réseau de l'entité"],
              ["R8", "En mobilité, VPN (IPsec) avant tout échange"],
              ["R9", "Données sensibles : TLS ou IPsec en plus"],
              ["R10", "WPA2 AES-CCMP ; en PSK, mot de passe d'une vingtaine de caractères"],
              ["R11", "PSK : changer le mot de passe et contrôler sa diffusion"],
              ["R12", "En entreprise : WPA-Entreprise (802.1X, EAP) et méthodes robustes"],
              ["R13", "Private VLAN invité en mode isolated"],
              ["R14", "Pas de SSID par défaut, ni trop explicite"],
              ["R15", "Désactiver WPS"],
              ["R16", "Administration sécurisée : HTTPS, réseau d'admin, mots de passe robustes"],
              ["R17", "Superviser les événements, de façon centralisée en entreprise"],
              ["R18", "Microgiciel des bornes à jour"],
              ["R19", "Ne jamais sous-estimer la zone de couverture"],
              ["R20", "Isoler le Wi-Fi du filaire, avec un filtrage strict"],
              ["R21", "Wi-Fi visiteurs : infrastructure dédiée et isolée"],
              ["R22", "GPO pour verrouiller la configuration Wi-Fi des postes Windows"],
              ["R23", "Déployer les paramètres de connexion Wi-Fi par GPO"]
            ] }
          ]
        }
      ]
    },

    /* ======================================================================
       ANSSI : guide de déploiement 802.1X (2018)
       ====================================================================== */
    {
      id: "anssi-8021x",
      titre: "Déployer 802.1X",
      source: "ANSSI · guide ANSSI-PA-043 (2018)",
      resume: "Vocabulaire, connexion en 4 étapes, méthodes EAP, serveur RADIUS, VLAN, limites, cas d'usage et lien avec le TP.",
      quiz: "anssi-8021x",
      sections: [
        {
          id: "vocabulaire",
          titre: "Le vocabulaire du guide",
          blocs: [
            { type: "attention", text: "Piège : l'ANSSI appelle **« client »** le switch ou la borne Wi-Fi (l'**authenticator** de la norme, le NAS de ton TP), et **« serveur »** le serveur AAA (RADIUS). L'appareil de l'utilisateur, c'est le **supplicant**." },
            { type: "table", head: ["Terme", "Sens"], rows: [
              ["**AAA**", "Authentication, Authorization, Accounting (authentification, autorisation, traçabilité)"],
              ["**Supplicant**", "Logiciel du poste qui cherche à se connecter"],
              ["**Client**", "Switch ou borne qui offre les ports (authentificateur)"],
              ["**Serveur**", "Serveur AAA, en pratique RADIUS"],
              ["**EAPoL**", "EAP over LAN, directement sur Ethernet, Ethertype `0x888E`"],
              ["**Réseau de confiance**", "Réseau maîtrisé entre les clients et le serveur"],
              ["**Réseau à accès contrôlé**", "Réseau des utilisateurs, protégé par AAA"]
            ] }
          ]
        },
        {
          id: "fonctionnement",
          titre: "Le fonctionnement et les 4 étapes",
          blocs: [
            { type: "list", items: [
              "Un port (filaire, ou association Wi-Fi) est d'abord **non autorisé** : seul l'**EAPoL** passe. Après authentification, il devient **autorisé** et tout passe.",
              "Si le serveur ne répond pas, le port **reste fermé** : la disponibilité du serveur est vitale.",
              "Le client fait une **rupture protocolaire** : EAPoL côté supplicant, RADIUS sur IP côté serveur.",
              "**RADIUS** plutôt que Diameter (successeur de RADIUS, utilisé en 3G/4G, mais rare sur les équipements d'entreprise) : c'est **R1**."
            ] },
            { type: "steps", items: [
              "**Initialisation** : le client détecte la connexion et met le port en non autorisé.",
              "**Identification** : EAP-Request/Identity, EAP-Response/Identity, puis **Access-Request** vers le serveur.",
              "**Négociation EAP** : le serveur propose une méthode dans un **Access-Challenge** ; si le supplicant la refuse, il donne les siennes et on recommence.",
              "**Authentification** : échanges selon la méthode, puis **Access-Accept** (port ouvert) ou **Access-Reject** (port fermé)."
            ] },
            { type: "sequence", acteurs: ["Supplicant", "Client (switch, borne)", "Serveur RADIUS"], messages: [
              { de: 1, a: 0, texte: "EAP-Request/Identity" },
              { de: 0, a: 1, texte: "EAP-Response/Identity" },
              { de: 1, a: 2, texte: "Access-Request (identité)" },
              { de: 2, a: 1, texte: "Access-Challenge (méthode EAP)" },
              { de: 1, a: 0, texte: "EAP-Request (méthode)" },
              { de: 0, a: 1, texte: "EAP-Response" },
              { de: 1, a: 2, texte: "Access-Request" },
              { de: 2, a: 1, texte: "**Access-Accept** (+ clé Wi-Fi)" },
              { de: 1, a: 0, texte: "EAP-Success : port autorisé" }
            ] },
            { type: "p", text: "**En Wi-Fi, la clé de chiffrement est propre à chaque utilisateur.** Elle est négociée pendant l'authentification, et le serveur l'envoie à la borne dans l'Access-Accept. Elle est renouvelée au moins à chaque connexion. C'est ce qui sépare les utilisateurs entre eux, contrairement au PSK." }
          ]
        },
        {
          id: "methodes",
          titre: "Les méthodes EAP",
          blocs: [
            { type: "table", head: ["Méthode", "Principe", "Niveau de sécurité"], rows: [
              ["EAP-MD5", "Défi-réponse avec MD5", "**Faible** : serveur non authentifié, dictionnaire, homme du milieu, et **inutilisable en Wi-Fi** (pas de clés)"],
              ["EAP-MSCHAPv2 seul", "Mot de passe, authentification mutuelle", "**Faible** : dictionnaire, résistance équivalente à **DES**"],
              ["**EAP-TLS**", "Certificat des deux côtés", "**Sûr**, mais il faut une PKI. L'identité du client reste visible."],
              ["**PEAP**", "Certificat serveur, tunnel TLS, puis mot de passe dedans", "**Correct**, avec les recommandations. Créé par Microsoft."],
              ["EAP-TTLS", "Proche de PEAP mais incompatible ; masque l'identité", "Correct sous conditions (risque d'homme du milieu)"]
            ] },
            { type: "p", text: "Pourquoi EAP-TTLS est moins bien que PEAP : ses clés ne viennent **que du tunnel TLS**, pas de l'authentification interne. Un attaquant peut monter le tunnel avec le serveur et relayer la méthode interne du supplicant. PEAP, lui, combine les deux (**R9**)." }
          ]
        },
        {
          id: "recos-auth",
          titre: "Authentification et protocoles (R2 à R9)",
          blocs: [
            { type: "list", items: [
              "**R2** : authentifier les supplicants (sinon, le réseau est aussi sûr qu'un réseau ouvert).",
              "**R3** : autoriser à partir d'une **liste exhaustive d'identités**, cohérente entre identification et authentification. « Tout supplicant authentifié est autorisé » n'est pas une bonne règle.",
              "**R4** : protéger la confidentialité et l'intégrité des secrets (serveur, clients, supplicants).",
              "**R5** : protocoles avec cryptographie standard, **authentification mutuelle**, identité masquée si besoin.",
              "**R6** : **interdire côté serveur les méthodes non encapsulées** (EAP-MD5, EAP-MSCHAPv2 seuls). Sinon, un faux point d'accès relaie l'échange nu dans un tunnel.",
              "**R7** : en Wi-Fi, déployer du **WPA2-Enterprise** (en 2026 : WPA3-Enterprise).",
              "**R8** : **TLS récent** avec **confidentialité persistante (PFS)** : une clé privée volée ne déchiffre pas les sessions passées.",
              "**R9** : clés issues des **deux** authentifications (PEAP oui, TTLS non)."
            ] }
          ]
        },
        {
          id: "serveur",
          titre: "Serveur et réseau de confiance (R10 à R16)",
          blocs: [
            { type: "list", items: [
              "**R10, R11** : serveur sur une **machine dédiée** (ou un hyperviseur de même niveau de sécurité), système **durci**. S'il est compromis, ce sont les identifiants de **tous** les utilisateurs qui fuient.",
              "**R12** : **au moins deux serveurs**, et doubler ce dont ils dépendent (annuaire, base).",
              "**R13** : le réseau de confiance est **dédié**, séparé des utilisateurs et de l'administration.",
              "**R14** : **un secret partagé différent par client**, aléatoire, d'au moins **22 caractères** (62 caractères possibles, donc environ 128 bits), supervisé et renouvelé.",
              "**R15** : protéger physiquement le réseau de confiance. **R15+** : authentifier les clients. **R15++** : protéger RADIUS avec **RadSec (TLS)**, **DTLS** ou **IPsec**.",
              "**R16** : **journaliser et superviser**. En fonctionnement normal, il n'y a pas d'erreurs : chaque erreur est un signal."
            ] },
            { type: "attention", text: "RADIUS protège l'intégrité de ses messages avec **MD5** et le secret partagé (faible), et **la clé maîtresse Wi-Fi y circule sans être chiffrée** : quelqu'un qui écoute le réseau de confiance peut déchiffrer le trafic Wi-Fi." }
          ]
        },
        {
          id: "vlan",
          titre: "Le VLAN dynamique (R17 et R17-)",
          blocs: [
            { type: "p", text: "Le serveur peut choisir le VLAN d'après l'identifiant, l'adresse de la borne, le port ou le SSID. Mais le numéro de VLAN voyage dans un **champ RADIUS non protégé** : quelqu'un qui contrôle le serveur ou le réseau de confiance pourrait le modifier." },
            { type: "list", items: [
              "**R17** : l'affectation **statique** en priorité.",
              "**R17-** : le VLAN dynamique est acceptable pour les **VLAN utilisateurs**, si le switch ou la borne **filtre localement** les VLAN autorisés (liste blanche).",
              "Les **VLAN d'administration ne sont jamais** attribués dynamiquement.",
              "Activer le VLAN dynamique partout est une mauvaise pratique : le serveur RADIUS, peu protégé, deviendrait critique."
            ] },
            { type: "p", text: "Rappel : un VLAN (802.1Q) seul ne vaut pas un cloisonnement physique ou cryptographique." }
          ]
        },
        {
          id: "limites",
          titre: "Les limites de 802.1X (R18 à R21)",
          blocs: [
            { type: "list", items: [
              "**Hub ou switch derrière un port authentifié** : les autres appareils profitent de l'ouverture. Parade **R18** : **une seule adresse MAC par port**.",
              "**Boîtier pirate entre le poste et la prise** : il laisse passer l'EAPoL du vrai poste et fait passer un autre appareil. Sans **MACsec** (chiffrement du lien filaire, encore rare), pas de vraie parade. **R19** : cloisonner, superviser et authentifier l'accès à chaque service.",
              "**Appareils qui s'authentifient seuls** (téléphones IP, postes sans utilisateur) : **R20**, limiter leurs services au strict nécessaire. La **ToIP** doit être séparée du réseau bureautique.",
              "**Poste légitime transformé en routeur** : il contourne tout. **R21** : maîtriser la configuration des postes."
            ] }
          ]
        },
        {
          id: "supplicants",
          titre: "Les supplicants",
          blocs: [
            { type: "table", head: ["Système", "Méthodes prises en charge", "À savoir"], rows: [
              ["Windows 7", "EAP-TLS, PEAP", "Filaire : service « Configuration automatique de réseau câblé », **non démarré par défaut**"],
              ["Windows 8 et plus", "+ EAP-TTLS", "Wi-Fi : « Service de configuration automatique WLAN »"],
              ["iOS 8 et plus", "EAP-TLS, PEAP-MSCHAPv2, TTLS-MSCHAPv2", "EAP-TLS : certificat installé avant"],
              ["macOS 10.10 et plus", "EAP-TLS, PEAP-MSCHAPv2, TTLS-MSCHAPv2", "Se règle dans les préférences réseau"],
              ["Linux, Android", "La plupart", "**wpa_supplicant** (les outils graphiques en sont des interfaces)"]
            ] }
          ]
        },
        {
          id: "decision",
          titre: "Faut-il déployer 802.1X ? (R22 à R27)",
          blocs: [
            { type: "p", text: "Avant tout, vérifier que le gain de sécurité vaut le coût de mise en place et de maintien. L'arbre de décision du guide :" },
            { type: "table", head: ["Situation", "Que faire"], rows: [
              ["**Wi-Fi**", "802.1X, toujours (**R22**)"],
              ["**Filaire, locaux sûrs, branchements fixes**", "Une seule MAC par port (**R23**) ; 802.1X pas indispensable. Attention aux prises brassées mais pas encore utilisées : le premier appareil branché est accepté."],
              ["**Prises en libre accès pour les collaborateurs**", "802.1X avec VLAN dynamique (**R24**)"],
              ["**Prises accessibles à des personnes malveillantes**", "802.1X (**R25**), par exemple dans les salles de réunion"],
              ["**Un attaquant peut toucher un poste authentifié**", "802.1X ne suffit pas : inspecter les câbles (**R26**), appliquer R18, R19 et R20 (**R27**)"]
            ] }
          ]
        },
        {
          id: "tp",
          titre: "Ton TP face au guide",
          blocs: [
            { type: "table", head: ["Dans le TP", "Ce que dit l'ANSSI"], rows: [
              ["PEAP-MSCHAPv2", "Niveau « correct », à condition d'interdire MSCHAPv2 seul côté serveur (R6)"],
              ["Certificat de l'autorité « Ne pas valider »", "**À proscrire en production** : sinon un faux point d'accès récupère les échanges"],
              ["VLAN attribué par RADIUS", "Acceptable pour les VLAN utilisateurs, avec un filtrage local (R17-) ; le statique reste préférable"],
              ["Un seul serveur NPS", "Il en faut **au moins deux** (R12)"],
              ["Un secret partagé simple", "**Un secret par borne**, aléatoire, de 22 caractères ou plus (R14)"],
              ["WPA2-Entreprise", "Admis avec **PMF** ; WPA3-Enterprise par certificats recommandé en 2026"],
              ["Isolation des invités avec iptables", "C'est bien la logique ANSSI : Wi-Fi invité isolé, filtrage entre les VLAN"]
            ] }
          ]
        },
        {
          id: "r-guide",
          titre: "Les recommandations du guide en une ligne",
          blocs: [
            { type: "table", head: ["N°", "En une ligne"], rows: [
              ["R1", "RADIUS plutôt que Diameter"],
              ["R2", "Authentifier les supplicants"],
              ["R3", "Autoriser par une liste exhaustive d'identités"],
              ["R4", "Protéger les secrets d'authentification"],
              ["R5", "Crypto standard, authentification mutuelle, identité masquée"],
              ["R6", "Interdire les méthodes non encapsulées"],
              ["R7", "Wi-Fi : WPA2-Enterprise"],
              ["R8", "TLS récent avec confidentialité persistante"],
              ["R9", "Clés issues des deux authentifications"],
              ["R10", "Serveur dédié (ou hyperviseur de même niveau)"],
              ["R11", "Système du serveur durci"],
              ["R12", "Au moins deux serveurs"],
              ["R13", "Réseau de confiance dédié"],
              ["R14", "Un secret partagé par client, 22 caractères ou plus"],
              ["R15", "Protéger physiquement le réseau de confiance"],
              ["R15+", "Authentifier les clients sur le réseau de confiance"],
              ["R15++", "Protéger RADIUS (RadSec, DTLS, IPsec)"],
              ["R16", "Journaliser et superviser"],
              ["R17", "VLAN statique en priorité"],
              ["R17-", "VLAN dynamique utilisateurs filtré ; jamais d'administration"],
              ["R18", "Une seule adresse MAC par port"],
              ["R19", "Cloisonner, superviser, authentifier les services"],
              ["R20", "Services limités en authentification automatique"],
              ["R21", "Maîtriser la configuration des postes"],
              ["R22", "Wi-Fi : 802.1X"],
              ["R23", "Locaux maîtrisés : une MAC par port, prises brassées avec précaution"],
              ["R24", "Prises en libre accès : 802.1X et VLAN dynamique"],
              ["R25", "Prises accessibles à des malveillants : 802.1X"],
              ["R26", "Inspecter régulièrement les câbles"],
              ["R27", "Contre le piégeage : R18, R19 et R20"]
            ] }
          ]
        }
      ]
    },

    /* ======================================================================
       Cisco : Wi-Fi 6 (802.11ax)
       ====================================================================== */
    {
      id: "wifi6",
      titre: "Le Wi-Fi 6 (802.11ax)",
      source: "Cisco · livre blanc (2018, mis à jour en 2020)",
      resume: "OFDMA, MU-MIMO, 1024-QAM, symboles, BSS Coloring, TWT, portée, débits et comparaison avec le Wi-Fi 5.",
      quiz: "cisco-wifi6",
      sections: [
        {
          id: "idee",
          titre: "L'idée générale",
          blocs: [
            { type: "p", text: "Le Wi-Fi 6 (**HE**, High Efficiency) cherche surtout à être **plus efficace quand il y a beaucoup d'appareils**, plus que plus rapide. Il emprunte aux réseaux mobiles (**LTE**) un fonctionnement plus prévisible : c'est la borne qui planifie qui émet." },
            { type: "p", text: "Cisco résume ses gains selon trois axes :" },
            { type: "steps", items: [
              "une **modulation plus dense** (1024-QAM), pour une pointe de débit de plus de 35 % ;",
              "un **accès au canal planifié** par la borne (**OFDMA**) : moins d'attente, moins de latence ;",
              "une **signalisation plus robuste**, qui fonctionne avec un signal plus faible."
            ] },
            { type: "p", text: "Les usages visés : vidéo 4K et 8K, réalité virtuelle et augmentée (plus de 1 Gbit/s et moins de 10 ms), objets connectés, délestage du réseau mobile vers le Wi-Fi." }
          ]
        },
        {
          id: "ofdma",
          titre: "OFDMA et RU",
          blocs: [
            { type: "p", text: "Le canal est découpé en groupes de sous-porteuses, les **RU** (Resource Units), attribués à **plusieurs clients dans une même transmission**, en descendant comme en montant. C'est l'équivalent des **blocs de ressources de la 4G**." },
            { type: "list", items: [
              "Plus petite RU : **26 sous-porteuses** (environ **2 MHz**). Plus grande : **2 × 996** (**160 MHz**).",
              "En 802.11ac, tout le canal allait à un seul utilisateur par transmission.",
              "Le partage se fait maintenant sur trois dimensions : **temps** (contention), **espace** (MU-MIMO) et **fréquence** (OFDMA).",
              "Résultat : moins de collisions, moins de gigue et moins de latence.",
              "L'OFDMA reste **compatible avec EDCA/CSMA** (l'accès classique)."
            ] }
          ]
        },
        {
          id: "mu-mimo",
          titre: "MU-MIMO et trames de déclenchement",
          blocs: [
            { type: "list", items: [
              "Jusqu'à **8 flux spatiaux** sur la borne (1 à 8 par client).",
              "Nouveauté : le **MU-MIMO et l'OFDMA en sens montant**, planifiés par la borne grâce aux **trigger frames**.",
              "Montant : la borne choisit les clients et leurs RU, envoie un trigger, les clients émettent ensemble, puis la borne acquitte tout le monde (**M-BA**).",
              "Les téléphones et portables ont souvent **1 ou 2 antennes** : d'où l'intérêt de servir plusieurs petits clients en même temps."
            ] },
            { type: "retenir", items: [
              "4 clients, paquets de 1 500 octets : montant **× 2,2** environ, descendant **+10 %** environ.",
              "Le gain est encore plus grand avec de petits paquets (voix, ACK TCP)."
            ] }
          ]
        },
        {
          id: "qam",
          titre: "La modulation 1024-QAM",
          blocs: [
            { type: "list", items: [
              "**10 bits** par symbole (2¹⁰ = 1024) au lieu de 8 en 256-QAM : **+25 %** de débit brut.",
              "Nouveaux **MCS 10 et 11** (codage 3/4 et 5/6). Avec 5/6 : 5/6 × 10 = **8,33 bits utiles** par sous-porteuse.",
              "Prix à payer : les points de constellation sont **plus serrés**, il faut environ **6 dB de SNR en plus**. Utilisable seulement **près de la borne**."
            ] },
            { type: "p", text: "Les « plus de 35 % » du résumé : 1024-QAM (+25 %) combiné à des symboles plus efficaces (environ +10 %), et 1,25 × 1,10 ≈ 1,37." }
          ]
        },
        {
          id: "symboles",
          titre: "Symboles et intervalles de garde",
          blocs: [
            { type: "table", head: ["", "802.11ac", "802.11ax"], rows: [
              ["Durée d'un symbole", "3,2 µs", "**12,8 µs**"],
              ["Intervalle de garde", "0,4 ou 0,8 µs", "**0,8, 1,6 ou 3,2 µs**"],
              ["Temps utile", "3,2 / 3,6 = 88,9 %", "12,8 / 13,6 = 94 %"],
              ["Sous-porteuses de données (80 MHz)", "234", "**980**"]
            ] },
            { type: "p", text: "L'**intervalle de garde** absorbe les **échos** (multitrajets) avant le symbole suivant. En intérieur, l'étalement est d'environ 300 ns ; en extérieur, 1 km d'écart de trajet donne environ 3,2 µs. D'où un débit en extérieur **jusqu'à deux fois** supérieur au 802.11ac." }
          ]
        },
        {
          id: "bss-color",
          titre: "BSS Coloring",
          blocs: [
            { type: "p", text: "Chaque réseau (BSS) reçoit une **couleur** codée sur **6 bits** dans le **préambule** (champ SIG). Un appareil sait tout de suite si un signal vient de son réseau ou d'un réseau voisin (**OBSS**, Overlapping BSS)." },
            { type: "list", items: [
              "**Même couleur** : l'appareil attend dès un faible niveau reçu (comme avant).",
              "**Autre couleur** : il ne s'arrête qu'au-delà d'un **seuil plus haut** (OBSS-PD), donc plus d'émissions simultanées.",
              "Revers : un peu moins d'**équité** ; ça marche surtout dans un **réseau géré**."
            ] }
          ]
        },
        {
          id: "twt",
          titre: "Target Wake Time (TWT)",
          blocs: [
            { type: "p", text: "L'appareil et la borne **négocient les heures de réveil**. Avant, le réveil dépendait des **balises** (environ toutes les 102,4 ms, modes U-APSD et WMM-PS). Le TWT économise beaucoup de batterie pour l'**IoT** et les téléphones, et permet aussi de planifier les émissions montantes pour réduire la contention." }
          ]
        },
        {
          id: "portee",
          titre: "Portée, bandes et compatibilité",
          blocs: [
            { type: "list", items: [
              "Avec des RU de 2 MHz, le bilan de liaison gagne **jusqu'à 8 dB** : une bande plus étroite capte moins de bruit.",
              "**Bi-bande** : 2,4 **et** 5 GHz (le 802.11ac n'était qu'en 5 GHz). Le Wi-Fi 6E ajoutera le 6 GHz.",
              "Un appareil 802.11ax gère les modes **802.11a/g/n/ac** obligatoires ; son préambule prolonge celui du 802.11a/g, donc les anciens appareils le détectent.",
              "Le **MU-RTS** réserve le canal pour plusieurs clients à la fois."
            ] }
          ]
        },
        {
          id: "debits",
          titre: "Les débits (couche physique)",
          blocs: [
            { type: "table", head: ["Norme", "Canal", "1 flux", "4 flux", "8 flux"], rows: [
              ["802.11ac", "80 MHz", "390 Mbit/s", "1,56 Gbit/s", "—"],
              ["802.11ac", "160 MHz", "780 Mbit/s", "3,12 Gbit/s", "—"],
              ["**802.11ax**", "80 MHz", "**600 Mbit/s**", "**2,4 Gbit/s**", "**4,8 Gbit/s**"],
              ["**802.11ax**", "160 MHz", "1,2 Gbit/s", "4,8 Gbit/s", "—"]
            ] },
            { type: "p", text: "Pour retrouver un débit : **sous-porteuses × bits utiles / durée du symbole avec sa garde**. Exemple 802.11ax : 980 × 8,33 / 13,6 µs ≈ **600 Mbit/s**. Exemple 802.11ac : 234 × 6,67 / 4 µs = **390 Mbit/s**." }
          ]
        },
        {
          id: "comparaison",
          titre: "Wi-Fi 5 contre Wi-Fi 6",
          blocs: [
            { type: "table", head: ["", "802.11ac (Wi-Fi 5)", "802.11ax (Wi-Fi 6)"], rows: [
              ["Bandes", "5 GHz", "2,4 et 5 GHz"],
              ["Partage du canal", "Temps et espace", "Temps, espace **et fréquence (OFDMA)**"],
              ["Montant", "En compétition", "**Planifié par la borne**"],
              ["Modulation max", "256-QAM", "1024-QAM"],
              ["Flux spatiaux (borne)", "4 en pratique", "8"],
              ["Économie d'énergie", "Liée aux balises", "TWT"],
              ["Interférences entre réseaux", "Peu gérées", "BSS Coloring"]
            ] },
            { type: "attention", text: "Le document date de 2018-2020 : ses conseils d'achat (installer du 802.11ac Wave 2 en attendant le 802.11ax) sont dépassés. Depuis, le 802.11ax est finalisé, et les générations suivantes (6E, 7) sont arrivées." }
          ]
        }
      ]
    }
  ]
});
