/* Documents ANSSI : note technique Wi-Fi (2013) et « Les essentiels : sécurisation des réseaux Wi-Fi » (2026) */
RC.registerQuiz("wifi-avance", "anssi-wifi", [
  /* ---------- Les risques du Wi-Fi ---------- */
  {
    question: "Selon l'ANSSI, que donne la compromission d'un réseau Wi-Fi à un attaquant ?",
    correct: "L'accès à tous les flux échangés sur ce réseau",
    wrong: ["Uniquement l'adresse MAC des terminaux connectés", "Seulement le nom du réseau (SSID)", "Uniquement le mot de passe d'administration de la borne"],
    explanation: "La compromission d'un réseau sans fil donne accès à l'ensemble des flux qui y passent, données sensibles comprises. Et l'écoute est facile : des outils gratuits la rendent possible sans compétence particulière."
  },
  {
    question: "Pourquoi un accès illégitime au Wi-Fi est-il dangereux, au-delà de l'écoute ?",
    correct: "Il sert de tremplin pour attaquer les postes, serveurs et équipements internes",
    wrong: ["Il permet de changer la fréquence d'émission de la borne", "Il désactive automatiquement le pare-feu de tous les postes", "Il donne un accès direct à tous les comptes Active Directory"],
    explanation: "Une fois « dans » le réseau, l'attaquant est en position privilégiée : il peut s'attaquer plus facilement aux autres ressources du système d'information (postes de travail, serveurs, équipements réseau)."
  },
  {
    question: "Quelle portée la norme et la réglementation visent-elles pour le Wi-Fi, en ligne directe ?",
    correct: "Environ 100 mètres",
    wrong: ["Environ 10 mètres", "Environ 1 kilomètre", "Environ 30 mètres"],
    explanation: "Le Wi-Fi est prévu pour une faible portée : environ 100 m en ligne directe. Mais un attaquant peut aller bien au-delà (voir la question sur l'antenne à fort gain)."
  },
  {
    question: "Comment un attaquant peut-il capter un réseau Wi-Fi bien au-delà de sa portée « normale » ?",
    correct: "Avec un récepteur très sensible et une antenne à fort gain",
    wrong: ["En augmentant la puissance d'émission de la borne visée", "En changeant le canal Wi-Fi de son propre ordinateur", "En se connectant en IPv6 plutôt qu'en IPv4"],
    explanation: "C'est pour ça que l'ANSSI dit de ne jamais sous-estimer la zone de couverture : la portée dépend surtout de la sensibilité du récepteur de l'attaquant, pas seulement de la borne."
  },
  {
    question: "D'après la note ANSSI de 2013, quelle est la puissance d'émission maximale autorisée en France pour le Wi-Fi ?",
    correct: "100 mW en rayonnement isotrope (PIRE)",
    wrong: ["1 W en rayonnement isotrope (PIRE)", "10 mW en rayonnement isotrope (PIRE)", "500 mW en rayonnement isotrope (PIRE)"],
    explanation: "100 mW PIRE, soit 20 dBm. Cette limite concerne l'émetteur : elle n'empêche pas un attaquant de recevoir de loin avec une antenne à fort gain."
  },
  {
    question: "Que révèlent les « probe requests » envoyées par une interface Wi-Fi allumée ?",
    correct: "Son adresse MAC (fabricant, modèle) et les réseaux qu'elle connaît",
    wrong: ["Les mots de passe des réseaux Wi-Fi enregistrés", "L'adresse IP publique et la position GPS du terminal", "Uniquement le canal sur lequel la carte est réglée"],
    explanation: "Une interface activée balaie les fréquences et répond aux sollicitations. Son adresse MAC permet de retrouver le fabricant et le modèle. Si la connexion automatique est activée, elle cherche aussi les SSID qu'elle connaît : on apprend où le terminal se connecte d'habitude."
  },
  {
    question: "Pourquoi une faille dans un pilote Wi-Fi est-elle particulièrement grave ?",
    correct: "Le pilote s'exécute avec le plus haut niveau de privilèges",
    wrong: ["Le pilote est le seul logiciel qui accède à Internet", "Le pilote ne peut jamais être mis à jour", "Le pilote stocke en clair les mots de passe du système"],
    explanation: "Le microcode de la puce et le pilote tournent le plus souvent avec les plus hauts privilèges. Exploiter une faille peut donc compromettre tout le terminal, ou le point d'accès. D'où la recommandation de garder système et pilotes à jour."
  },
  {
    question: "Selon l'ANSSI, quand vaut-il mieux se passer complètement du Wi-Fi ?",
    correct: "Quand il ne répond à aucun besoin concret",
    wrong: ["Quand le réseau compte plus de 50 utilisateurs", "Quand le bâtiment est déjà raccordé en fibre", "Quand les terminaux sont des ordinateurs portables"],
    explanation: "La simple présence du Wi-Fi dans un équipement crée un risque. S'il ne sert à rien, il vaut mieux ne pas l'utiliser ou le désactiver."
  },
  {
    question: "Lequel de ces éléments ne fait PAS partie de ce dont dépend la sécurité d'un réseau Wi-Fi, selon la note ?",
    correct: "La marque des ordinateurs portables des utilisateurs",
    wrong: ["La portée des signaux radio", "Les mécanismes d'authentification utilisés", "L'administration et la supervision des bornes"],
    explanation: "La note cite cinq éléments : la portée du signal, l'authentification, le chiffrement (souvent dérivé de l'authentification), l'administration et la supervision, et les autres réglages des points d'accès."
  },
  {
    question: "Pour faire passer des données sensibles ou critiques, que recommande l'ANSSI ?",
    correct: "Le filaire, ou à défaut un chiffrement en plus (IPsec ou TLS)",
    wrong: ["Le WPA2-PSK avec un mot de passe de 8 caractères", "Un Wi-Fi ouvert, plus rapide qu'un réseau chiffré", "Un SSID caché pour que personne ne trouve le réseau"],
    explanation: "Les ondes radio sont exposées à l'écoute et au brouillage. Pour des données classifiées, confidentielles, ou critiques pour une infrastructure, le filaire reste préférable. Sinon, il faut ajouter un chiffrement de bout en bout comme IPsec ou TLS."
  },
  {
    question: "Qui doit valider la politique de sécurité Wi-Fi d'un organisme ?",
    correct: "La direction, qui peut assumer les risques restants",
    wrong: ["Chaque utilisateur, lors de sa première connexion", "Le fabricant des points d'accès Wi-Fi installés", "Le fournisseur d'accès à Internet de l'entreprise"],
    explanation: "Le Wi-Fi peut être une vulnérabilité majeure. Sa politique, issue d'une analyse de risques, doit donc être validée tout en haut (par la direction), par quelqu'un qui peut assumer les risques résiduels."
  },
  {
    question: "Pourquoi une politique de sécurité Wi-Fi ne doit-elle pas imposer de contraintes irréalistes ?",
    correct: "Les utilisateurs seraient tentés de la contourner",
    wrong: ["La loi limite le nombre de règles d'une politique", "Les bornes ne peuvent pas appliquer trop de règles", "Le Wi-Fi deviendrait plus lent pour tout le monde"],
    explanation: "Une règle trop pénible pousse les utilisateurs à trouver un moyen de l'éviter (borne personnelle, partage de connexion…), ce qui est pire que pas de règle."
  },
  {
    question: "Début 2013, quelle part des réseaux Wi-Fi n'utilisait aucun chiffrement ou un chiffrement obsolète ?",
    correct: "Près de la moitié",
    wrong: ["Moins de 5 %", "Environ un quart", "Presque 100 %"],
    explanation: "C'est le constat de départ de la note : près de la moitié des réseaux Wi-Fi étaient sans chiffrement ou avec un chiffrement dépassé. La sécurité du Wi-Fi était mal comprise."
  },
  {
    question: "Combien de recommandations la note technique Wi-Fi de l'ANSSI (2013) contient-elle ?",
    correct: "23",
    wrong: ["10", "27", "50"],
    explanation: "R1 à R23, classées par cible : tous les terminaux, les terminaux professionnels, les points d'accès, l'architecture réseau et l'environnement Active Directory. Le guide 802.1X, lui, va jusqu'à R27."
  },

  /* ---------- Chiffrement : WEP, WPA, WPA2, WPA3 ---------- */
  {
    question: "Lors de sa publication en 1997, la norme 802.11 prévoyait-elle une protection cryptographique ?",
    correct: "Non, aucun profil de protection cryptographique",
    wrong: ["Oui, le WPA2 avec AES-CCMP", "Oui, le WPA3 avec authentification SAE", "Oui, un tunnel IPsec intégré"],
    explanation: "La première version de 802.11 n'avait aucune protection. Le WEP est arrivé ensuite, puis 802.11i (WPA, WPA2)."
  },
  {
    question: "Combien de temps faut-il pour casser une clé WEP, selon l'ANSSI ?",
    correct: "Moins d'une minute",
    wrong: ["Environ une semaine", "Plusieurs années", "Environ 24 heures"],
    explanation: "En s'appuyant sur une connexion légitime en cours, un attaquant retrouve la clé WEP en moins d'une minute, puis peut déchiffrer toutes les communications. L'usage du WEP doit être prohibé."
  },
  {
    question: "Quel algorithme de chiffrement le WEP utilise-t-il (mal) ?",
    correct: "RC4, un chiffrement par flot",
    wrong: ["AES, un chiffrement par bloc", "DES, un chiffrement par bloc", "RSA, un chiffrement asymétrique"],
    explanation: "Le WEP utilise RC4 de façon peu sûre, surtout à l'initialisation. En plus, il n'a pas d'authentification efficace, pas de renouvellement automatique des clés, et aucune séparation entre les utilisateurs."
  },
  {
    question: "Laquelle de ces faiblesses appartient au WEP ?",
    correct: "Aucun renouvellement automatique de la clé de chiffrement",
    wrong: ["Une clé trop longue qui ralentit tout le réseau", "Une authentification par certificat trop complexe", "Un chiffrement AES incompatible avec les vieux PC"],
    explanation: "Les trois défauts du WEP : pas d'authentification efficace ni de renouvellement automatique des clés, RC4 mal utilisé, et aucune séparation cryptographique entre les utilisateurs d'un même point d'accès."
  },
  {
    question: "Sur quel algorithme repose TKIP, le chiffrement du WPA ?",
    correct: "RC4, mieux initialisé",
    wrong: ["AES-CCMP, comme le WPA2", "SAE, comme le WPA3", "3DES, comme les anciens VPN"],
    explanation: "TKIP a été pensé comme une évolution du WEP : il garde RC4 mais corrige son initialisation. C'était une vraie amélioration, avec quelques failles mineures. Aujourd'hui, le WPA (TKIP) est obsolète."
  },
  {
    question: "Quel chiffrement, utilisé par le WPA2, l'ANSSI juge-t-elle robuste ?",
    correct: "AES-CCMP",
    wrong: ["RC4-TKIP", "WEP-104", "MD5-CHAP"],
    explanation: "AES-CCMP repose sur AES, un chiffrement par bloc. Il assure confidentialité et intégrité, et aucune attaque cryptographique réaliste n'existait à la publication de la note. Il est fourni par le matériel labellisé WPA2."
  },
  {
    question: "Quelle norme IEEE définit TKIP, AES-CCMP et les modes PSK et Entreprise ?",
    correct: "802.11i",
    wrong: ["802.11ac", "802.1Q", "802.11ax"],
    explanation: "802.11i regroupe les profils de sécurité du Wi-Fi : authentification, chiffrement et contrôle d'intégrité. 802.11ac et 802.11ax sont des normes radio, 802.1Q définit les VLAN."
  },
  {
    question: "Que dit le guide 802.1X de l'ANSSI (2018) au sujet du WPA (TKIP) ?",
    correct: "Il est obsolète et ne doit plus être utilisé",
    wrong: ["Il est conseillé pour les objets connectés", "Il est plus sûr que le WPA2, car plus ancien", "Il est obligatoire pour les réseaux invités"],
    explanation: "Le guide ne parle que de WPA2, en précisant en note que le WPA est obsolète et ne doit plus être utilisé."
  },
  {
    question: "Quel mode de sécurité l'ANSSI recommande-t-elle en priorité en 2026 pour un Wi-Fi d'entreprise ?",
    correct: "WPA3-Enterprise avec authentification par certificats",
    wrong: ["WPA2-Personal avec un mot de passe partagé", "WPA (TKIP) avec un SSID caché", "WEP 128 bits avec un filtrage MAC"],
    explanation: "Les essentiels 2026 citent WPA3-Enterprise, WPA2-Enterprise (sous condition) et WPA3-Personal. En WPA3-Enterprise, on n'utilise que des méthodes EAP par certificats, dont on vérifie la validité avant toute connexion."
  },
  {
    question: "Quels modes de sécurité les essentiels 2026 citent-ils comme robustes et éprouvés ?",
    correct: "WPA3-Enterprise, WPA2-Enterprise (avec PMF) et WPA3-Personal",
    wrong: ["WEP 128 bits, WPA-TKIP et WPA2-Personal sans PMF", "WPA2-Personal, WPS par code PIN et Wi-Fi ouvert", "WPA-TKIP, WPA3-Personal et WEP avec filtrage MAC"],
    explanation: "Trois modes seulement. Le WPA2-Enterprise n'est admis que sous condition : activer la protection des trames de gestion (PMF)."
  },
  {
    question: "À quelle condition le WPA2-Enterprise reste-t-il acceptable dans les essentiels 2026 ?",
    correct: "Activer la protection des trames de gestion (PMF)",
    wrong: ["Cacher le SSID du réseau", "Désactiver le chiffrement AES", "Laisser le WPS activé sur la borne"],
    explanation: "PMF (Protected Management Frames, norme 802.11w) protège les trames de gestion. C'est la condition posée par l'ANSSI pour garder du WPA2-Enterprise."
  },
  {
    question: "Que protège PMF (Protected Management Frames) ?",
    correct: "Les trames de gestion, comme les trames de désauthentification",
    wrong: ["Les trames de données, à la place d'AES", "Les mots de passe stockés sur le serveur RADIUS", "L'interface web d'administration de la borne"],
    explanation: "Sans PMF, un attaquant peut forger des trames de gestion, par exemple pour déconnecter de force les clients (désauthentification). PMF authentifie ces trames."
  },
  {
    question: "Pourquoi faut-il éviter le mode mixte (ou de transition) WPA3/WPA2 ?",
    correct: "Secrets partagés : les terminaux WPA3 sont affaiblis",
    wrong: ["Il empêche les terminaux WPA2 de se connecter", "Il double la consommation électrique des bornes", "Il est interdit par la réglementation française"],
    explanation: "En mode mixte, les secrets peuvent être communs aux modes WPA2 et WPA3, et les terminaux qui gèrent WPA3 subissent une dégradation de sécurité. Mieux vaut deux SSID séparés."
  },

  /* ---------- WPA-PSK ---------- */
  {
    question: "Pour quel usage le mode WPA-PSK (clé partagée) convient-il ?",
    correct: "Un point d'accès unique, sans besoin de confidentialité entre terminaux",
    wrong: ["Un grand réseau d'entreprise avec des centaines de bornes", "Un réseau où chaque connexion doit être tracée", "Un réseau où l'on doit retirer l'accès d'une personne"],
    explanation: "Le PSK convient à une borne seule, chez un particulier par exemple. Dès qu'il faut tracer les connexions, isoler les utilisateurs entre eux ou révoquer une personne, il faut le WPA-Entreprise."
  },
  {
    question: "Quel est le gros problème de confidentialité du WPA-PSK ?",
    correct: "Un abonné peut intercepter le trafic des autres abonnés du réseau",
    wrong: ["Le mot de passe circule en clair à chaque connexion", "Le chiffrement s'arrête au bout de 24 heures", "Il ne chiffre que le trafic montant"],
    explanation: "La clé est commune à tous : quelqu'un qui connaît le mot de passe et capte la connexion d'un autre peut déchiffrer son trafic. En environnement professionnel, l'ANSSI préfère donc EAP (WPA-Entreprise)."
  },
  {
    question: "En WPA-PSK, à partir de quoi la clé maîtresse de 256 bits est-elle calculée ?",
    correct: "Du mot de passe et du SSID",
    wrong: ["De l'adresse MAC de la borne seule", "Du certificat du serveur RADIUS", "De l'adresse IP du client"],
    explanation: "Le mot de passe est condensé et combiné avec le SSID pour produire une clé de 256 bits. C'est elle qui sert ensuite à l'authentification, au chiffrement et au contrôle d'intégrité."
  },
  {
    question: "Pourquoi faut-il changer un SSID par défaut (nom du fabricant ou de la box) en WPA-PSK ?",
    correct: "Un attaquant peut avoir des tables précalculées pour ce SSID",
    wrong: ["Un SSID par défaut désactive le chiffrement", "Les SSID par défaut sont limités à 11 Mbit/s", "Un SSID par défaut bloque les mises à jour"],
    explanation: "Comme la clé dépend du SSID, un SSID très courant permet de préparer à l'avance des tables de clés pour des milliers de mots de passe. La recherche du mot de passe est alors beaucoup plus rapide. D'où l'intérêt d'un SSID unique."
  },
  {
    question: "Quelle longueur de mot de passe la note de 2013 conseille-t-elle pour un WPA-PSK personnel ?",
    correct: "Une vingtaine de caractères, longs et complexes",
    wrong: ["8 caractères, le minimum accepté par la borne", "4 chiffres, comme un code PIN", "12 caractères, uniquement des lettres"],
    explanation: "Le mot de passe est enregistré dans les appareils : on n'a pas besoin de le retenir, donc on peut le faire long. Un mot de passe faible réduit à néant toute la sécurité du réseau."
  },
  {
    question: "Que faut-il faire avec le mot de passe d'un Wi-Fi protégé uniquement par WPA-PSK ?",
    correct: "Le changer régulièrement et contrôler à qui on le donne",
    wrong: ["Le noter sur la borne pour les visiteurs", "Le donner aux prestataires pour gagner du temps", "Ne jamais le changer pour éviter les coupures"],
    explanation: "Ne pas le communiquer à des tiers non autorisés (prestataires par exemple), ne pas l'écrire là où quelqu'un peut le voir, et le changer régulièrement, et immédiatement s'il a fuité."
  },
  {
    question: "Dans quel cas un Wi-Fi ouvert (sans chiffrement) peut-il être acceptable, selon la note de 2013 ?",
    correct: "S'il mène uniquement à une passerelle VPN (IPsec)",
    wrong: ["S'il n'est allumé que pendant les heures de bureau", "Si son SSID est caché pour que personne ne le voie", "Si seuls des téléphones professionnels s'y connectent"],
    explanation: "Si le réseau ouvert ne donne accès qu'à des équipements qui permettent de monter un VPN, c'est le tunnel qui assure l'authentification et la confidentialité."
  },

  /* ---------- WPA-Entreprise et EAP ---------- */
  {
    question: "Quel mode d'authentification l'ANSSI recommande-t-elle en environnement professionnel ?",
    correct: "WPA-Entreprise (802.1X et EAP) avec un serveur centralisé",
    wrong: ["WPA-PSK avec un mot de passe changé chaque année", "Un portail captif portant le nom de l'entreprise", "Un filtrage par adresse MAC sur chaque borne"],
    explanation: "Recommandation R12 de la note : WPA2 avec une authentification centralisée par WPA-Entreprise (802.1X et EAP) et des méthodes d'authentification robustes."
  },
  {
    question: "Quel avantage le WPA-Entreprise apporte-t-il par rapport au PSK ?",
    correct: "Retirer l'accès d'une seule personne sans changer la clé de tous",
    wrong: ["Ne plus avoir besoin de serveur d'authentification", "Supprimer le chiffrement pour gagner en débit", "Permettre la connexion sans aucun identifiant"],
    explanation: "Avec EAP, chaque connexion est rattachée à une personne, on peut révoquer un seul certificat ou un seul compte, et le client vérifie le certificat du serveur."
  },
  {
    question: "Avec EAP, pourquoi le client doit-il vérifier le certificat du serveur ?",
    correct: "Pour éviter de se connecter à un faux point d'accès",
    wrong: ["Pour accélérer la connexion au réseau Wi-Fi", "Pour obtenir une adresse IP plus rapidement", "Pour activer la bande 5 GHz de sa carte"],
    explanation: "Le client ne doit se connecter qu'aux réseaux dont le certificat a été délivré par une autorité de confiance de l'entreprise. Sinon, un faux point d'accès pourrait récupérer ses identifiants."
  },
  {
    question: "Selon la note de 2013, quelle méthode EAP robuste exige une IGC (PKI) avec un certificat pour chaque utilisateur ?",
    correct: "EAP-TLS",
    wrong: ["EAP-TTLS", "PEAP", "EAP-MD5"],
    explanation: "EAP-TLS : certificat et clé privée sur chaque utilisateur, donc une infrastructure de gestion de clés. C'est la méthode la plus sûre, mais la plus lourde à déployer."
  },
  {
    question: "Quelle méthode EAP n'exige qu'un certificat serveur et n'était pas native sous Windows en 2013 ?",
    correct: "EAP-TTLS",
    wrong: ["EAP-TLS", "PEAP", "EAP-MD5"],
    explanation: "Avec EAP-TTLS, seul le serveur a un certificat ; les utilisateurs s'authentifient le plus souvent par identifiant et mot de passe. Il n'était pas natif sous Windows en 2013 (il l'est depuis Windows 8, d'après le guide 802.1X)."
  },
  {
    question: "Quelle méthode EAP ressemble à EAP-TTLS mais est prise en charge nativement par Windows ?",
    correct: "PEAP",
    wrong: ["EAP-MD5", "EAP-TLS", "WPS-PIN"],
    explanation: "PEAP crée aussi un tunnel TLS avec le certificat du serveur, puis authentifie l'utilisateur dedans. C'est la méthode de ton TP (PEAP-MSCHAPv2 avec NPS)."
  },
  {
    question: "Que permet un Private VLAN invité en mode « isolated » (R13 de la note) ?",
    correct: "Empêcher les clients du même Wi-Fi de communiquer entre eux",
    wrong: ["Donner aux invités un accès complet au réseau interne", "Chiffrer le trafic des invités avec un VPN", "Augmenter le débit des clients invités"],
    explanation: "Chaque client est comme seul dans son propre VLAN : il ne peut pas parler aux autres clients. Ça protège la confidentialité des flux entre terminaux d'un même réseau."
  },
  {
    question: "En environnement Active Directory, à quoi sert le déploiement des paramètres Wi-Fi par GPO ?",
    correct: "À ne jamais communiquer les secrets Wi-Fi aux utilisateurs",
    wrong: ["À supprimer le besoin de chiffrer le Wi-Fi", "À rendre le SSID invisible pour les visiteurs", "À remplacer le serveur RADIUS par le contrôleur de domaine"],
    explanation: "R22 et R23 (2013) : les GPO verrouillent la configuration Wi-Fi et déploient SSID, clé et certificats sans que l'utilisateur les connaisse. En 2026, l'ANSSI ajoute l'auto-enrôlement des certificats par GPO."
  },
  {
    question: "Une fois les certificats auto-enrôlés par GPO, que recommandent les essentiels 2026 ?",
    correct: "N'accepter sur ce SSID que les connexions authentifiées par certificat",
    wrong: ["Supprimer le chiffrement sur le SSID concerné", "Donner le certificat aux visiteurs qui le demandent", "Revenir à un mot de passe partagé pour tous"],
    explanation: "Les postes reçoivent automatiquement leur certificat. On restreint ensuite l'accès au SSID aux seules connexions authentifiées par certificat : plus de mot de passe à faire fuiter."
  },

  /* ---------- WPS et UPnP ---------- */
  {
    question: "Que faut-il faire du WPS (Wi-Fi Protected Setup), selon l'ANSSI ?",
    correct: "Le désactiver systématiquement",
    wrong: ["L'activer uniquement en entreprise", "Le garder avec un code PIN à 8 chiffres", "L'utiliser à la place du WPA2"],
    explanation: "Le WPS réintroduit une grosse vulnérabilité dans un réseau WPA2. Il est à désactiver sur toutes les bornes (note de 2013 et essentiels 2026)."
  },
  {
    question: "Pourquoi le code PIN WPS est-il facile à casser ?",
    correct: "Il se devine en deux morceaux : 4 chiffres, puis 3 chiffres",
    wrong: ["Il vaut toujours 12345678 sur toutes les bornes", "Il est diffusé en clair dans les balises", "Il ne contient que des lettres minuscules"],
    explanation: "Au lieu de tester 10 millions de combinaisons, l'attaquant trouve d'abord 4 chiffres (10 000 essais), puis 3 (1 000 essais). Ça prend de quelques minutes à quelques heures."
  },
  {
    question: "Quelle différence importante y a-t-il entre l'attaque sur le WPS et l'attaque sur le WEP ?",
    correct: "Sur le WPS, il n'y a pas besoin qu'un appareil légitime soit connecté",
    wrong: ["Sur le WPS, il faut un accès physique à la borne", "Sur le WPS, l'attaque ne marche qu'en 5 GHz", "Sur le WPS, l'attaque demande des années de calcul"],
    explanation: "L'attaque sur le WEP s'appuie sur une connexion légitime en cours. Celle sur le WPS non : il suffit que la borne ait le WPS activé."
  },
  {
    question: "À quoi le WPS servait-il au départ ?",
    correct: "À connecter facilement un appareil en WPA2",
    wrong: ["À chiffrer les trames de gestion du Wi-Fi", "À authentifier les utilisateurs par certificat", "À isoler les invités dans un VLAN dédié"],
    explanation: "La Wi-Fi Alliance l'a créé pour transférer facilement la configuration WPA2 de la borne vers un terminal (imprimante, objet…). Quatre méthodes existent ; la principale, le code PIN, est vulnérable."
  },
  {
    question: "Quelle autre fonction des bornes les essentiels 2026 demandent-ils de désactiver si elle n'est pas utilisée ?",
    correct: "UPnP (Universal Plug and Play)",
    wrong: ["DHCP (Dynamic Host Configuration Protocol)", "DNS (Domain Name System)", "NTP (Network Time Protocol)"],
    explanation: "UPnP permet à un appareil d'ouvrir tout seul des ports sur la borne ou le routeur. S'il ne sert pas, on le coupe, comme le WPS."
  },

  /* ---------- Bonnes pratiques sur les terminaux ---------- */
  {
    question: "Que faire de l'interface Wi-Fi et du partage de connexion quand on ne s'en sert pas ?",
    correct: "Les désactiver",
    wrong: ["Les laisser actifs pour gagner du temps", "Passer l'interface en mode 2,4 GHz", "Activer la connexion automatique"],
    explanation: "Une interface allumée se signale (probe requests) et peut être attaquée. On n'active le Wi-Fi que lorsqu'on en a besoin (R1 de la note, et essentiels 2026)."
  },
  {
    question: "Pourquoi désactiver la connexion automatique aux réseaux Wi-Fi connus ?",
    correct: "Pour garder le contrôle et ne pas rejoindre un faux réseau du même nom",
    wrong: ["Pour libérer de la place dans la mémoire du terminal", "Pour éviter que la batterie se décharge trop vite", "Pour accélérer le démarrage du système"],
    explanation: "En connexion automatique, le terminal diffuse les noms des réseaux qu'il connaît. Un attaquant peut alors créer un point d'accès avec le même SSID pour attirer le terminal."
  },
  {
    question: "Dans une gare, un hôtel ou un café, que faut-il utiliser avant tout échange de données professionnelles ?",
    correct: "Le VPN maîtrisé par l'entreprise",
    wrong: ["Le mode navigation privée du navigateur", "Un SSID caché sur son téléphone", "Le Bluetooth à la place du Wi-Fi"],
    explanation: "Sur un réseau qui n'est pas de confiance, le VPN (IPsec par exemple) chiffre et authentifie tout le trafic jusqu'à l'entreprise."
  },
  {
    question: "Comment configurer le pare-feu local d'un ordinateur portable ?",
    correct: "Bloquer les connexions entrantes, notamment via le Wi-Fi",
    wrong: ["Bloquer toutes les connexions sortantes vers Internet", "Autoriser toutes les connexions du réseau local", "Le désactiver en Wi-Fi pour gagner en performance"],
    explanation: "Sur un Wi-Fi public, d'autres appareils peuvent tenter de se connecter au portable. Le pare-feu doit bloquer ces connexions entrantes."
  },
  {
    question: "Que faire avant de céder, reconditionner ou jeter un terminal ?",
    correct: "Supprimer les réseaux Wi-Fi connus et leurs secrets",
    wrong: ["Changer uniquement le nom de l'appareil", "Désactiver la mise en veille de la carte Wi-Fi", "Garder les réseaux pour le prochain utilisateur"],
    explanation: "Les mots de passe et certificats Wi-Fi enregistrés permettraient au prochain propriétaire de se connecter au réseau de l'entreprise."
  },
  {
    question: "Que dit l'ANSSI des bornes Wi-Fi personnelles branchées sur le réseau de l'entreprise ?",
    correct: "C'est interdit : seules les bornes de l'entité sont admises",
    wrong: ["C'est conseillé pour améliorer la couverture", "C'est autorisé si la borne est en WPA2-PSK", "C'est permis dans les salles de réunion"],
    explanation: "Une borne personnelle ouvre une porte non maîtrisée sur le réseau interne (R7 de la note, et essentiels 2026)."
  },
  {
    question: "Que recommandent les essentiels 2026 pour les terminaux non maîtrisés, comme les téléphones personnels ?",
    correct: "Les bloquer et n'enrôler que les terminaux maîtrisés",
    wrong: ["Les connecter au même SSID que les postes de travail", "Leur donner le mot de passe du réseau principal", "Les accepter s'ils ont un antivirus installé"],
    explanation: "Seuls les terminaux gérés par l'entreprise (enrôlés) se connectent. S'il faut accueillir des invités, on leur dédie un Wi-Fi séparé et cloisonné."
  },

  /* ---------- Points d'accès et architecture ---------- */
  {
    question: "Faut-il cacher le SSID d'un réseau Wi-Fi ?",
    correct: "Non : les terminaux qui le connaissent le diffusent",
    wrong: ["Oui, c'est la protection la plus efficace", "Oui, mais seulement pour le Wi-Fi invité", "Non, car cela désactive le chiffrement WPA2"],
    explanation: "Un terminal déjà connecté à un réseau caché diffuse le nom de ce réseau pour le retrouver. Le cacher n'apporte donc aucune sécurité."
  },
  {
    question: "Comment choisir le SSID d'un réseau d'entreprise ?",
    correct: "Un nom unique, sans indice sur l'activité ou les personnes",
    wrong: ["Le nom de l'entreprise suivi du bâtiment", "Le nom du fabricant, pour faciliter le support", "Le nom du service et de son responsable"],
    explanation: "On change le SSID par défaut (sinon tables précalculées en PSK) et on évite un nom trop explicite sur l'activité professionnelle ou des informations personnelles."
  },
  {
    question: "Comment l'ANSSI veut-elle cloisonner les réseaux Wi-Fi ?",
    correct: "Un VLAN par Wi-Fi, avec un pare-feu entre les réseaux",
    wrong: ["Un seul VLAN commun à tous les Wi-Fi et au filaire", "Un VLAN par borne, sans aucun filtrage entre eux", "Aucun VLAN, car le chiffrement Wi-Fi suffit"],
    explanation: "Chaque Wi-Fi dans son propre VLAN, séparé des autres Wi-Fi et du filaire. Les échanges nécessaires entre réseaux passent par un équipement de filtrage (pare-feu), dont les événements sont supervisés."
  },
  {
    question: "Pourquoi utiliser un SSID différent pour chaque mode de sécurité ?",
    correct: "Pour isoler les appareils qui ne gèrent pas WPA3 (IoT)",
    wrong: ["Pour que chaque utilisateur ait son propre réseau", "Pour pouvoir cacher un des réseaux aux visiteurs", "Pour répartir la charge entre 2,4 et 5 GHz"],
    explanation: "Exemple des essentiels 2026 : un SSID « Postes de travail » en WPA3-Enterprise et un SSID « IoT » en WPA2-Enterprise pour les automates et IHM qui ne gèrent pas WPA3."
  },
  {
    question: "Pourquoi dédier un réseau aux objets connectés (automates, IHM) ?",
    correct: "Ils sont plus vulnérables et souvent sans WPA3",
    wrong: ["Ils consomment plus de débit que les PC", "Ils ont besoin d'un SSID caché pour marcher", "Ils ne savent se connecter qu'en 2,4 GHz"],
    explanation: "Ces équipements sont souvent plus fragiles et ne suivent pas toujours les dernières normes de sécurité. On les isole pour qu'une compromission ne touche pas les postes de travail."
  },
  {
    question: "Comment doit être conçu un Wi-Fi « visiteurs » ?",
    correct: "Dédié, isolé des autres réseaux, sans accès au réseau interne",
    wrong: ["Sur le même VLAN que les postes, avec un mot de passe", "Ouvert, avec accès aux imprimantes de l'entreprise", "Caché, pour que seuls les invités le trouvent"],
    explanation: "R21 (2013) et essentiels 2026 : une infrastructure dédiée, cloisonnée, avec une politique plus restrictive. Idéalement en Private VLAN « isolated » pour que les invités ne se voient pas entre eux."
  },
  {
    question: "Comment limiter la zone de couverture d'un réseau Wi-Fi ?",
    correct: "Antennes directives et réglage de la puissance",
    wrong: ["En cachant le SSID du réseau", "En activant le WPS sur la borne", "En changeant de canal toutes les heures"],
    explanation: "Note de la recommandation R19 : les antennes directionnelles et le réglage de la puissance permettent de contrôler la zone couverte."
  },
  {
    question: "L'isolement géographique d'un point d'accès suffit-il à le protéger ?",
    correct: "Non, il ne faut jamais sous-estimer la zone de couverture",
    wrong: ["Oui, au-delà de 100 m le signal est inexploitable", "Oui, si la borne est à l'intérieur d'un bâtiment", "Oui, si la borne émet uniquement en 5 GHz"],
    explanation: "R19 : ne jamais penser être à l'abri parce que la borne est isolée. Avec une antenne à fort gain, on capte le signal bien plus loin que prévu."
  },

  /* ---------- Administration ---------- */
  {
    question: "Avec quels protocoles faut-il administrer les points d'accès et les contrôleurs ?",
    correct: "Des protocoles sécurisés comme HTTPS (TLS) ou SSH",
    wrong: ["HTTP et Telnet, plus simples à configurer", "FTP et TFTP, pour aller plus vite", "SNMPv1 avec la communauté « public »"],
    explanation: "Les protocoles en clair (HTTP, Telnet, SNMPv1) laissent passer les mots de passe d'administration sans protection."
  },
  {
    question: "Où connecter l'interface d'administration des bornes Wi-Fi ?",
    correct: "Sur un réseau d'administration dédié, fermé aux utilisateurs Wi-Fi",
    wrong: ["Sur le Wi-Fi invité, pour administrer de partout", "Sur le même VLAN que les postes de travail", "Directement sur Internet avec une IP publique"],
    explanation: "Un réseau d'administration dédié, sécurisé et cloisonné. Au minimum, les utilisateurs Wi-Fi ne doivent pas pouvoir atteindre l'interface d'administration."
  },
  {
    question: "Où faut-il envoyer les journaux des points d'accès et des contrôleurs ?",
    correct: "Vers une infrastructure centrale de supervision",
    wrong: ["Nulle part, ils ralentissent les bornes", "Sur une clé USB branchée sur chaque borne", "Par e-mail à tous les utilisateurs"],
    explanation: "Les événements de sécurité doivent pouvoir être collectés et analysés. Les centraliser permet de repérer une attaque qui touche plusieurs bornes."
  },
  {
    question: "Pour un Wi-Fi public, quelle obligation légale les essentiels 2026 rappellent-ils ?",
    correct: "Conserver les données de connexion (CNIL)",
    wrong: ["Afficher le mot de passe Wi-Fi à l'entrée", "Limiter le débit à 1 Mbit/s par client", "Couper le réseau entre 22 h et 6 h"],
    explanation: "Un fournisseur de Wi-Fi public doit respecter la réglementation sur la conservation des données de connexion. La CNIL publie des ressources sur le sujet."
  },
  {
    question: "Que faut-il changer sur une borne neuve ?",
    correct: "Tous les secrets par défaut, administration comprise",
    wrong: ["Uniquement le canal radio choisi en usine", "Rien, la configuration d'usine est déjà sûre", "Seulement la langue de l'interface web"],
    explanation: "Mots de passe Wi-Fi, certificats et mots de passe d'administration : tout ce qui est fourni par défaut est connu ou devinable. Les nouveaux secrets doivent être robustes."
  },
  {
    question: "Que faire quand un secret Wi-Fi est compromis, ou qu'on le soupçonne ?",
    correct: "Le changer sans délai",
    wrong: ["Attendre le prochain changement prévu", "Cacher le SSID du réseau", "Redémarrer la borne Wi-Fi"],
    explanation: "Les essentiels 2026 : diffuser les secrets au seul personnel autorisé, les changer régulièrement, et immédiatement en cas de compromission ou de doute."
  },
  {
    question: "Que faire des mises à jour des bornes, contrôleurs, pilotes et terminaux ?",
    correct: "Les déployer systématiquement et au plus vite",
    wrong: ["Les éviter pour ne pas casser la configuration", "Les faire seulement tous les cinq ans", "Les réserver aux points d'accès invités"],
    explanation: "Systèmes, pilotes, microgiciels des bornes, contrôleurs et terminaux : les failles Wi-Fi sont corrigées par les mises à jour, qu'il faut appliquer dans les meilleurs délais."
  },

  /* ---------- Annexe technique ---------- */
  {
    question: "D'après l'annexe de la note ANSSI, quelle variante du Wi-Fi a introduit le MIMO ?",
    correct: "802.11n",
    wrong: ["802.11b", "802.11g", "802.11i"],
    explanation: "802.11a : 5 GHz et OFDM. 802.11b : 2,4 GHz avec étalement de spectre. 802.11g : 2,4 GHz et OFDM. 802.11n : MIMO. 802.11ac : amélioration du 802.11n. 802.11i : sécurité."
  },
  {
    question: "D'après l'annexe de la note ANSSI, quelle variante utilise la bande 5 GHz avec l'OFDM ?",
    correct: "802.11a",
    wrong: ["802.11b", "802.11g", "802.11i"],
    explanation: "802.11a utilise le 5 GHz et l'OFDM. 802.11g utilise aussi l'OFDM, mais en 2,4 GHz. 802.11b est en 2,4 GHz avec un étalement de spectre."
  },
  {
    question: "Qui délivre les labels (WPA2, Wi-Fi 6…) aux produits Wi-Fi ?",
    correct: "La Wi-Fi Alliance",
    wrong: ["L'IEEE", "L'ANSSI", "L'ARCEP"],
    explanation: "L'IEEE écrit la norme 802.11. La Wi-Fi Alliance certifie les produits qui en respectent les éléments importants et leur donne des labels."
  }
]);
