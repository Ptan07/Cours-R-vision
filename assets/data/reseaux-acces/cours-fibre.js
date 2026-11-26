/* Cours 1 : transmission sur fibre optique, boucle locale et FTTH */
RC.registerQuiz("reseaux-acces", "cours-fibre", [
  {
    question: "Quelle est la vitesse de la lumière dans le vide ?",
    correct: "3·10⁸ m/s",
    wrong: ["3·10⁶ m/s", "2·10⁸ m/s", "3·10¹⁰ m/s"],
    explanation: "c = 300 000 km/s = 3·10⁸ m/s. Dans un autre milieu, la lumière va moins vite : v = c / n."
  },
  {
    question: "Quel est l'indice de réfraction approximatif de la silice (verre des fibres) ?",
    correct: "n ≈ 1,5",
    wrong: ["n ≈ 1", "n ≈ 1,3", "n ≈ 2,4"],
    explanation: "Air ≈ 1, eau ≈ 1,33, silice ≈ 1,5. La lumière y va donc à environ c / 1,5 = 200 000 km/s."
  },
  {
    question: "Quelle est la vitesse de la lumière dans le verre d'une fibre (n ≈ 1,5) ?",
    correct: "Environ 200 000 km/s",
    wrong: ["Environ 300 000 km/s", "Environ 450 000 km/s", "Environ 100 000 km/s"],
    explanation: "v = c / n = 300 000 / 1,5 = 200 000 km/s."
  },
  {
    question: "Quelle relation lie la longueur d'onde λ et la fréquence f ?",
    correct: "λ = c / f",
    wrong: ["λ = c × f", "λ = f / c", "λ = 1 / (c × f)"],
    explanation: "La longueur d'onde dans le vide vaut λ = c / f : plus la fréquence est grande, plus λ est petite."
  },
  {
    question: "Que dit la loi de réfraction de Descartes ?",
    correct: "n1 · sin i = n2 · sin r",
    wrong: ["n1 · cos i = n2 · cos r", "n1 / sin i = n2 / sin r", "n1 · i = n2 · r"],
    explanation: "C'est la loi de Snell-Descartes. Quand on passe d'un milieu plus réfringent à un moins réfringent, il existe un angle limite au-delà duquel il y a réflexion totale."
  },
  {
    question: "Pour que la lumière soit guidée dans une fibre, il faut que…",
    correct: "l'indice du cœur soit supérieur à celui de la gaine",
    wrong: ["l'indice de la gaine soit supérieur à celui du cœur", "le cœur et la gaine aient le même indice", "la gaine soit opaque"],
    explanation: "Cœur plus réfringent que la gaine : les rayons qui dépassent l'angle limite sont totalement réfléchis à l'interface cœur/gaine."
  },
  {
    question: "Comment s'appelle le film de protection qui recouvre la gaine d'une fibre ?",
    correct: "Le revêtement primaire",
    wrong: ["Le cœur", "La férule", "Le radôme"],
    explanation: "Structure d'une fibre : cœur (indice élevé), gaine (indice plus faible), puis revêtement primaire de protection."
  },
  {
    question: "Pourquoi le bruit électromagnétique ne limite-t-il pas le débit d'une fibre optique ?",
    correct: "La fibre est quasiment immunisée contre les perturbations électromagnétiques",
    wrong: ["Le revêtement primaire filtre toutes les perturbations électromagnétiques", "La gaine absorbe le bruit avant qu'il n'atteigne le cœur de la fibre", "Le laser émet assez fort pour que le bruit devienne négligeable"],
    explanation: "La lumière n'est pas perturbée par les champs électromagnétiques. Le bruit vient surtout des équipements électro-optiques (émetteurs, récepteurs)."
  },
  {
    question: "Quel phénomène limite principalement le débit dans une fibre multimode ?",
    correct: "La dispersion intermodale",
    wrong: ["Le bruit électromagnétique", "La diaphonie", "La réflexion de Fresnel"],
    explanation: "Les rayons suivent des chemins de longueurs différentes : l'impulsion s'étale dans le temps, proportionnellement à la longueur de la fibre."
  },
  {
    question: "Qu'est-ce que la dispersion d'une impulsion lumineuse ?",
    correct: "Son étalement dans le temps au cours de la propagation",
    wrong: ["Une perte de puissance due aux impuretés", "Un changement de longueur d'onde", "Une réflexion sur un connecteur"],
    explanation: "Une impulsion courte à l'entrée ressort plus longue. À haut débit, les bits finissent par se chevaucher."
  },
  {
    question: "Quel est l'intérêt d'une fibre à gradient d'indice ?",
    correct: "Les rayons des bords vont plus vite et rattrapent en partie leur retard",
    wrong: ["Elle supprime totalement la dispersion intermodale, comme une monomode", "Elle atténue beaucoup moins la lumière à 850 nm qu'une fibre classique", "Les rayons du centre vont plus vite et arrivent tous en même temps"],
    explanation: "L'indice diminue progressivement vers l'extérieur du cœur. Les rayons qui font le plus long chemin vont plus vite, ce qui réduit la dispersion intermodale (sans la supprimer)."
  },
  {
    question: "Pourquoi une fibre monomode n'a-t-elle pas de dispersion intermodale ?",
    correct: "Son cœur est si fin que la propagation est uniquement longitudinale",
    wrong: ["Son indice varie progressivement, ce qui compense les écarts de trajet", "Elle n'utilise qu'une seule longueur d'onde, émise par un laser très pur", "Sa gaine absorbe tous les rayons qui partent en biais dans la fibre"],
    explanation: "Avec un cœur de quelques µm, il n'y a plus de « rebonds » sur les parois : un seul mode se propage, dans l'axe de la fibre."
  },
  {
    question: "Quel est le diamètre de cœur typique d'une fibre multimode ?",
    correct: "62,5 µm",
    wrong: ["9 mm", "0,5 µm", "625 µm"],
    explanation: "Multimode : 50 ou 62,5 µm. Monomode : quelques µm seulement (environ 9 µm)."
  },
  {
    question: "Quelles normes désignent les fibres monomodes ?",
    correct: "OS1 et OS2",
    wrong: ["OM1 à OM5", "G.711 et G.729", "SC et LC"],
    explanation: "OM1 à OM5 = fibres multimodes (surtout en LAN). OS1 et OS2 = fibres monomodes (LAN et longue distance)."
  },
  {
    question: "Quelles sont les pertes de transmission fondamentales d'une fibre optique ?",
    correct: "L'absorption et la diffusion de Rayleigh",
    wrong: ["Les connecteurs et les épissures", "La dispersion et le bruit", "Les courbures et les splitters"],
    explanation: "Ce sont les pertes dues au matériau lui-même (la silice). Les connecteurs, épissures ou courbures sont des pertes liées à l'installation."
  },
  {
    question: "Comment évolue la diffusion de Rayleigh quand la longueur d'onde augmente ?",
    correct: "Elle diminue",
    wrong: ["Elle augmente", "Elle ne change pas", "Elle double"],
    explanation: "Elle varie en 1/λ⁴ : plus λ est grande, plus le matériau paraît homogène. C'est pour ça qu'on travaille dans l'infrarouge."
  },
  {
    question: "Quelle partie de la diffusion de Rayleigh est utilisée par le réflectomètre ?",
    correct: "La rétrodiffusion (lumière renvoyée vers l'émetteur)",
    wrong: ["La réfraction (lumière qui s'échappe dans la gaine)", "L'absorption (lumière captée par les impuretés)", "La dispersion (étalement de l'impulsion dans le temps)"],
    explanation: "Une petite partie de la lumière est diffusée vers l'arrière : le réflectomètre « voit » ainsi le faisceau s'éloigner dans la fibre."
  },
  {
    question: "Que se passe-t-il si une fibre est trop courbée ?",
    correct: "Une partie de la lumière sort par réfraction dans la gaine",
    wrong: ["La lumière est amplifiée", "La longueur d'onde change", "Rien, la fibre guide toujours toute la lumière"],
    explanation: "Au-delà d'une certaine courbure, l'angle d'incidence ne permet plus la réflexion totale : la lumière s'échappe."
  },
  {
    question: "Quelle est l'atténuation typique d'une fibre monomode à 1550 nm ?",
    correct: "Environ 0,21 dB/km",
    wrong: ["Environ 2,5 dB/km", "Environ 0,37 dB/km", "Environ 3 dB/km"],
    explanation: "Monomode : ≈ 0,37 dB/km à 1310 nm et ≈ 0,21 dB/km à 1550 nm, la fenêtre la moins atténuée."
  },
  {
    question: "Quelles longueurs d'onde sont utilisées en fibre monomode ?",
    correct: "1310 nm et 1550 nm",
    wrong: ["850 nm et 1300 nm", "450 nm et 700 nm", "100 nm et 200 nm"],
    explanation: "850 et 1300 nm servent en multimode. 1310 et 1550 nm sont les fenêtres de la monomode."
  },
  {
    question: "Quelle longueur de fibre monomode obtient-on environ avec une préforme de 1 m et 10 cm de diamètre ?",
    correct: "Environ 150 km",
    wrong: ["Environ 1,5 km", "Environ 15 km", "Environ 1 500 km"],
    explanation: "La préforme est chauffée vers 2000 °C et étirée par gravité jusqu'au diamètre de la fibre (fibrage)."
  },
  {
    question: "Qu'est-ce qu'une épissure ?",
    correct: "Un raccordement non démontable entre deux fibres",
    wrong: ["Un raccordement démontable par connecteurs SC ou LC", "Un défaut de fabrication visible au réflectomètre", "Un boîtier qui amplifie le signal entre deux fibres"],
    explanation: "Le meilleur raccordement est la soudure par fusion, faite par une soudeuse automatique."
  },
  {
    question: "Quelle perte introduit une bonne soudure par fusion ?",
    correct: "Moins de 0,1 dB",
    wrong: ["Environ 3 dB", "Environ 1 dB", "Environ 10 dB"],
    explanation: "La soudure donne les meilleures épissures : moins de 0,1 dB et un encombrement réduit."
  },
  {
    question: "Que signifie APC dans un connecteur SC/APC ?",
    correct: "Angled Physical Contact : la face est polie en biais",
    wrong: ["Advanced Power Control : la puissance est régulée", "All Purpose Connector : il est compatible avec tout", "Automatic Polarity Contact : la polarité est inversée"],
    explanation: "L'angle dévie la lumière réfléchie hors de la fibre. Attention : PC et APC ne sont pas compatibles."
  },
  {
    question: "Quel est le module optique enfichable le plus courant aujourd'hui ?",
    correct: "Le SFP",
    wrong: ["Le GBIC", "Le DSLAM", "Le PTO"],
    explanation: "GBIC = ancien module. SFP (small form-factor pluggable) = module actuel, enfichable à chaud."
  },
  {
    question: "Un SFP avec un levier d'extraction bleu est prévu pour…",
    correct: "une fibre monomode",
    wrong: ["une fibre multimode", "un câble cuivre", "une antenne radio"],
    explanation: "Levier bleu = monomode. Levier noir ou beige = multimode."
  },
  {
    question: "Quelle est la particularité d'un SFP « BX » 1490/1310 nm ?",
    correct: "Il est bidirectionnel sur une seule fibre",
    wrong: ["Il atteint 120 km", "Il fonctionne en multimode à 850 nm", "Il utilise 4 fibres"],
    explanation: "Il émet sur une longueur d'onde et reçoit sur l'autre. On le relie à un BX inversé (1310/1490)."
  },
  {
    question: "Un SFP « SX » fonctionne à…",
    correct: "850 nm, en multimode, environ 550 m à 1 Gbit/s",
    wrong: ["1550 nm, en monomode, environ 80 km à 1 Gbit/s", "1310 nm, en monomode, environ 10 km à 1 Gbit/s", "1490 nm, en monomode, environ 40 km à 1 Gbit/s"],
    explanation: "SX = multimode 850 nm. LX = 1310 nm 10 km, ZX = 1550 nm 80 km, EZX = 1550 nm 120 km."
  },
  {
    question: "Comment le réflectomètre calcule-t-il la distance d d'un événement ?",
    correct: "d = (c / n) × t / 2",
    wrong: ["d = c × t", "d = (c / n) × t × 2", "d = n × t / c"],
    explanation: "La lumière fait un aller-retour : on divise par 2 le trajet parcouru pendant t, à la vitesse c/n."
  },
  {
    question: "À quoi sert la fibre amorce d'environ 500 m placée après le réflectomètre ?",
    correct: "À éloigner la fibre testée de la zone morte",
    wrong: ["À amplifier le signal", "À filtrer la longueur d'onde", "À protéger l'œil de l'opérateur"],
    explanation: "Le détecteur est ébloui juste après l'émission (zone morte). Sans amorce, les défauts du début de la fibre seraient invisibles."
  },
  {
    question: "Sur quoi repose un amplificateur optique ?",
    correct: "Une portion de fibre dopée à l'erbium, pompée optiquement",
    wrong: ["Une conversion en signal électrique puis un ampli", "Un miroir parabolique", "Un splitter inversé"],
    explanation: "Il amplifie sans passer par l'électrique, vers 1550 nm, avec un gain de 30 à 50 dB. Il permet des liaisons de plus de 160 km."
  },
  {
    question: "Quel est l'espacement entre deux longueurs d'onde en DWDM ?",
    correct: "0,8 nm",
    wrong: ["1,6 nm", "16 nm", "0,08 nm"],
    explanation: "WDM : 1,6 nm. DWDM (Dense) : 0,8 nm. U-DWDM : 0,4 voire 0,2 nm. Autour de 1550 nm (1530 à 1565 nm)."
  },
  {
    question: "Qu'est-ce qu'un IXP ?",
    correct: "Un point d'échange où les fournisseurs d'accès s'échangent du trafic",
    wrong: ["Un central téléphonique d'Orange qui héberge les DSLAM", "L'équipement installé chez l'abonné pour se connecter", "Un type de fibre optique utilisé pour les câbles sous-marins"],
    explanation: "IXP = Internet eXchange Point. Les FAI et les CDN s'y interconnectent par des accords de peering."
  },
  {
    question: "En quelle année la boucle locale cuivre doit-elle avoir complètement disparu en France ?",
    correct: "2030",
    wrong: ["2025", "2040", "2050"],
    explanation: "Elle est remplacée progressivement par la fibre. Il n'est plus possible d'ouvrir de nouvelles lignes cuivre selon les zones depuis 2022 à 2026."
  },
  {
    question: "Par multiples de combien les paires de cuivre sont-elles regroupées dans les câbles ?",
    correct: "7",
    wrong: ["2", "8", "10"],
    explanation: "7, 14, 28, 56, 112, 224, 448, 896… Une seule paire va du point de concentration jusqu'à l'abonné."
  },
  {
    question: "Quel équipement du NRA dialogue avec les box ADSL ?",
    correct: "Le DSLAM",
    wrong: ["L'OLT", "L'ONT", "Le PTO"],
    explanation: "Le DSLAM est au cuivre ce que l'OLT est à la fibre. Les concurrents d'Orange installent leurs DSLAM au NRA : c'est le dégroupage."
  },
  {
    question: "Comment s'appelle le local qui héberge les OLT ?",
    correct: "Le NRO (nœud de raccordement optique)",
    wrong: ["Le PTO (point de terminaison optique)", "Le PMZ (point de mutualisation de zone)", "Le PB (point de branchement optique)"],
    explanation: "Le NRO est l'équivalent du NRA pour la fibre."
  },
  {
    question: "À quoi sert le PMZ (point de mutualisation de zone) ?",
    correct: "À permettre aux différents opérateurs d'accéder à la boucle locale fibre",
    wrong: ["À amplifier le signal optique avant qu'il n'arrive chez les abonnés", "À héberger les OLT de tous les opérateurs de la zone", "À convertir le signal optique en signal électrique pour le cuivre"],
    explanation: "Il évite de tirer une fibre par opérateur jusqu'à chaque abonné."
  },
  {
    question: "Sur quel boîtier l'abonné branche-t-il sa box fibre ?",
    correct: "Le PTO (point de terminaison optique)",
    wrong: ["Le PMZ (point de mutualisation de zone)", "Le NRO (nœud de raccordement optique)", "La prise en T de la ligne téléphonique"],
    explanation: "Chemin : NRO, PMZ, point de branchement, PTO puis ONT (la box)."
  },
  {
    question: "Qu'est-ce qu'un OLT ?",
    correct: "L'équipement actif côté opérateur, installé au NRO",
    wrong: ["L'équipement actif chez l'abonné (la box fibre)", "Le coupleur passif qui partage la fibre", "L'amplificateur à erbium des liaisons longues"],
    explanation: "OLT = Optical Line Termination. Il dialogue avec les ONT des abonnés."
  },
  {
    question: "Qu'est-ce qu'un ONT ?",
    correct: "L'équipement actif optique chez l'abonné (la box fibre)",
    wrong: ["L'équipement actif côté opérateur, installé au NRO", "Le coupleur passif placé dans la rue", "Le DSLAM qui alimente les lignes VDSL"],
    explanation: "ONT = Optical Network Termination. Un ONU peut aussi être un équipement intermédiaire (ex. DSLAM VDSL alimenté en fibre)."
  },
  {
    question: "Quel est le principal inconvénient de l'architecture point-à-point (P2P) ?",
    correct: "Elle coûte cher : N fibres et 2N équipements pour N abonnés",
    wrong: ["Le débit est partagé entre tous les abonnés de la fibre", "Elle nécessite un commutateur actif dans la rue", "Elle impose de chiffrer les données descendantes en AES"],
    explanation: "Chaque abonné a sa fibre dédiée. Elle est utilisée par Free et en partie par SFR."
  },
  {
    question: "Quelle architecture FTTH n'a aucun équipement actif entre le central et l'abonné ?",
    correct: "Le point-à-multipoint passif (PON)",
    wrong: ["Le point-à-point", "Le point-à-multipoint actif", "La boucle locale cuivre"],
    explanation: "Une fibre part du central, puis des coupleurs (splitters) passifs la partagent. C'est le choix d'Orange, SFR et Bouygues."
  },
  {
    question: "Dans un réseau point-à-multipoint actif, qu'est-ce qui remplace le coupleur ?",
    correct: "Un commutateur Ethernet",
    wrong: ["Un amplificateur à erbium", "Un réflectomètre", "Un multiplexeur WDM"],
    explanation: "Inconvénient : il faut un local et une alimentation électrique pour chaque équipement actif."
  },
  {
    question: "Quels sont les débits typiques d'un GPON ?",
    correct: "2,4 Gbit/s descendant et 1,2 Gbit/s montant",
    wrong: ["1,2 Gbit/s descendant et 2,4 Gbit/s montant", "10 Gbit/s dans les deux sens", "100 Mbit/s dans les deux sens"],
    explanation: "Le montant peut aussi être à 2,4 Gbit/s selon les équipements."
  },
  {
    question: "Quelles longueurs d'onde utilise le GPON sur une seule fibre ?",
    correct: "1490 nm en descendant et 1310 nm en montant",
    wrong: ["1310 nm en descendant et 1490 nm en montant", "850 nm dans les deux sens", "1550 nm dans les deux sens"],
    explanation: "C'est un duplexage en longueur d'onde : les deux sens circulent en même temps sur la même fibre."
  },
  {
    question: "Quel est le taux de division total maximal admis entre un OLT et les ONT ?",
    correct: "128",
    wrong: ["16", "32", "1024"],
    explanation: "Plusieurs coupleurs peuvent se succéder, mais la division totale ne doit pas dépasser 128."
  },
  {
    question: "Quelle est la durée d'une trame GPON ?",
    correct: "125 µs",
    wrong: ["1 ms", "20 ms", "4,6 ms"],
    explanation: "Les trames font 125 µs dans les deux sens, soit 8 000 trames par seconde."
  },
  {
    question: "Lequel de ces rôles n'est PAS celui du PCBd (en-tête de la trame descendante) ?",
    correct: "Transporter les trames Ethernet des abonnés",
    wrong: ["Synchroniser les box avec l'OLT", "Activer le chiffrement descendant", "Régler le trafic montant"],
    explanation: "Les données des abonnés sont dans le payload GTC, sous forme de trames GEM. Le PCBd est la partie contrôle."
  },
  {
    question: "Dans l'en-tête GEM, à quoi sert le Port-ID (12 bits) ?",
    correct: "À identifier le type de flux et la box concernée",
    wrong: ["À donner la longueur de la trame GEM en octets", "À indiquer si la trame est le dernier fragment", "À détecter et corriger les erreurs de l'en-tête"],
    explanation: "Exemples : internet de M. Dupont, ToIP de M. Martin, gestion OMCI d'une box…"
  },
  {
    question: "À quoi sert le champ PLI de l'en-tête GEM ?",
    correct: "À donner la longueur de la trame GEM, pour savoir où commence la suivante",
    wrong: ["À identifier la box et le type de flux concernés par la trame", "À chiffrer le contenu de la trame avec la clé de la box", "À indiquer la priorité du flux pour la QoS descendante"],
    explanation: "PLI = Payload Length Indicator, sur 12 bits. Une box non concernée par une trame GEM peut ainsi la sauter."
  },
  {
    question: "À quoi sert le champ PTI (3 bits) de l'en-tête GEM ?",
    correct: "À indiquer si la trame GEM est le dernier fragment d'une trame Ethernet",
    wrong: ["À donner l'adresse IP de la box destinataire de la trame", "À choisir la longueur d'onde utilisée pour la transmission", "À mesurer la distance entre la box et l'OLT (ranging)"],
    explanation: "Une trame Ethernet peut être fragmentée sur plusieurs trames GEM. Le PTI dit si c'est la fin."
  },
  {
    question: "Pourquoi les trames GEM descendantes sont-elles chiffrées en AES-128 ?",
    correct: "Parce qu'elles sont diffusées à toutes les box de la fibre",
    wrong: ["Parce que la fibre est sensible au bruit électromagnétique", "Pour réduire la dispersion des impulsions lumineuses", "Parce que le sens montant fonctionne en TDMA"],
    explanation: "Le splitter copie tout le signal vers chaque box. Sans chiffrement, un voisin pourrait lire les données des autres."
  },
  {
    question: "Pourquoi les box les plus proches de l'OLT doivent-elles retarder leur émission ?",
    correct: "Pour que les bursts de toutes les box arrivent sans se chevaucher",
    wrong: ["Pour économiser de l'énergie quand le trafic est faible", "Pour laisser à l'OLT le temps de déchiffrer les trames", "Parce qu'elles reçoivent plus de lumière que les autres"],
    explanation: "Les box se calent sur la trame descendante. Une box proche reçoit cette trame plus tôt et doit donc décaler son émission."
  },
  {
    question: "Qu'est-ce qu'un T-Cont ?",
    correct: "Un conteneur de trafic montant, associé à un niveau de QoS",
    wrong: ["Un type de connecteur optique utilisé sur les OLT", "Le champ de l'en-tête GEM qui donne la longueur", "Un coupleur passif qui partage la fibre entre box"],
    explanation: "Chaque box a un ou plusieurs T-Cont. Chaque T-Cont contient un ou plusieurs ports GEM."
  },
  {
    question: "Quel type de T-Cont offre une bande passante fixe et prioritaire, même si elle n'est pas utilisée ?",
    correct: "Type 1",
    wrong: ["Type 2", "Type 3", "Type 4"],
    explanation: "Type 2 : fixe, seulement si demandé. Type 3 : variable avec un minimum garanti. Type 4 : non garanti. Type 5 : tous les cas."
  },
  {
    question: "Quel type de T-Cont n'offre aucune garantie de bande passante ?",
    correct: "Type 4",
    wrong: ["Type 1", "Type 2", "Type 3"],
    explanation: "Type 4 = best effort, typiquement la connexion internet."
  },
  {
    question: "Qu'est-ce qu'un Alloc-ID ?",
    correct: "L'identifiant du créneau temporel attribué à un T-Cont dans la trame montante",
    wrong: ["L'identifiant du flux dans l'en-tête d'une trame GEM descendante", "L'adresse MAC de la box, utilisée pour l'enregistrer sur l'OLT", "Le numéro de série de l'OLT, transmis dans chaque trame"],
    explanation: "Chaque T-Cont est transmis dans un (ou plusieurs) créneau(x) identifié(s) par un Alloc-ID."
  },
  {
    question: "Comment est défini un créneau dans la trame montante ?",
    correct: "Par un octet de début (Slot Start) et un octet de fin (Slot Stop)",
    wrong: ["Par une longueur d'onde dédiée à chaque box de la fibre", "Par le Port-ID de la trame GEM que la box doit envoyer", "Par l'adresse IP de la box, envoyée dans le PCBd"],
    explanation: "Ces valeurs sont envoyées par l'OLT dans le PCBd de la trame descendante, pour chaque Alloc-ID."
  },
  {
    question: "Pourquoi le Slot Stop d'une box et le Slot Start de la suivante ne sont-ils pas contigus ?",
    correct: "Pour absorber les différences d'horloge et de distance entre les box",
    wrong: ["Pour y placer l'en-tête de chiffrement AES de la trame", "Pour transmettre la vidéo RF à 1550 nm entre les bursts", "Pour laisser passer le signal descendant à 1490 nm"],
    explanation: "C'est l'écart inter-salves (inter burst gap)."
  },
  {
    question: "À quelle fréquence l'OLT peut-il modifier les débits alloués ?",
    correct: "À chaque trame, soit toutes les 125 µs",
    wrong: ["Une fois par seconde", "Une fois par jour", "Seulement au démarrage de la box"],
    explanation: "L'OLT recalcule les allocations à chaque trame avec un algorithme (DBA) qui tient compte de la QoS des T-Cont."
  },
  {
    question: "Quel est l'apport du WDM-PON ?",
    correct: "Une longueur d'onde par abonné, ce qui isole les trafics",
    wrong: ["La suppression des coupleurs, remplacés par des switchs", "Le passage à la fibre multimode, moins chère", "Un débit fixe de 10 Gbit/s garanti à chaque abonné"],
    explanation: "Plus de risque de chevauchement après chaque coupleur. Le multiplexage statistique lié à la QoS est conservé."
  }
]);
