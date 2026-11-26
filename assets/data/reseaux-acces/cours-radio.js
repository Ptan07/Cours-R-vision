/* Cours 2, partie 1 : transmissions radio, antennes, bilan de liaison, faisceaux hertziens, satellites */
RC.registerQuiz("reseaux-acces", "cours-radio", [
  {
    question: "Quels sont les deux principaux intérêts d'une liaison radio par rapport à une liaison câblée ?",
    correct: "Économiser le câblage et permettre la mobilité",
    wrong: ["Un débit illimité et aucune interférence", "Une meilleure sécurité et aucun partage", "L'absence de fréquence à gérer"],
    explanation: "Inconvénients : la ressource radio est partagée (planification, sécurité) et les obstacles ou interférences peuvent couper la liaison."
  },
  {
    question: "Une onde radio est constituée…",
    correct: "d'un champ électrique et d'un champ magnétique variables et perpendiculaires",
    wrong: ["d'un seul champ électrique statique qui s'éloigne de l'antenne", "de photons guidés dans l'air comme dans une fibre optique", "d'un courant électrique qui circule dans l'air jusqu'au récepteur"],
    explanation: "Ces deux champs s'éloignent de l'antenne à la vitesse c = 300 000 km/s."
  },
  {
    question: "Dans quelle bande fonctionnent les radios FM ?",
    correct: "88 à 108 MHz",
    wrong: ["2,4 GHz", "10 à 16 GHz", "174 à 240 MHz"],
    explanation: "174 à 240 MHz = DAB+. 400 à 800 MHz = TNT. 10 à 16 GHz = TV par satellite."
  },
  {
    question: "Quelles fréquences utilise le Wi-Fi ?",
    correct: "2,4 GHz et 5 GHz",
    wrong: ["700 MHz et 800 MHz", "88 et 108 MHz", "1,2 et 1,6 GHz"],
    explanation: "1,2 et 1,6 GHz = GPS. 2,4 GHz est aussi la fréquence du Bluetooth et des fours à micro-ondes."
  },
  {
    question: "Qu'énonce le principe de réciprocité d'une antenne ?",
    correct: "Ses caractéristiques en émission et en réception sont les mêmes",
    wrong: ["Elle émet autant de puissance qu'elle en reçoit", "Elle rayonne pareil dans toutes les directions", "Son impédance est toujours de 50 Ω"],
    explanation: "Directivité, impédance, polarisation… sont identiques en émission et en réception."
  },
  {
    question: "Pourquoi une partie de la puissance peut-elle être renvoyée vers l'amplificateur d'émission ?",
    correct: "Son impédance n'est pas adaptée à celle du câble, ou l'environnement renvoie l'onde",
    wrong: ["Le câble coaxial est trop court pour transporter toute la puissance", "La fréquence est trop basse pour que le câble la transmette", "L'antenne est isotrope et renvoie la moitié de ce qu'elle reçoit"],
    explanation: "Mauvaise adaptation d'impédance ou parois métalliques proches : l'antenne n'émet pas toute la puissance."
  },
  {
    question: "Quelle est la puissance surfacique p_iso à la distance l d'une antenne isotrope de puissance P_E ?",
    correct: "p_iso = P_E / (4π l²)",
    wrong: ["p_iso = P_E / (2π l)", "p_iso = P_E × 4π l²", "p_iso = P_E / l"],
    explanation: "La puissance se répartit sur la surface d'une sphère de rayon l, soit 4π l²."
  },
  {
    question: "Que signifie l'unité dBi ?",
    correct: "Des dB par rapport à une antenne isotrope",
    wrong: ["Des dB par rapport à une puissance de 1 mW", "Des dB par rapport à une tension de 1 µV", "Des dB mesurés à l'intérieur de l'antenne"],
    explanation: "Le gain d'une antenne isotrope vaut donc 0 dBi."
  },
  {
    question: "Une antenne directive émet-elle plus de puissance au total qu'une antenne isotrope ?",
    correct: "Non : elle concentre la même puissance dans certaines directions",
    wrong: ["Oui, elle émet g fois plus de puissance au total", "Oui, si c'est une parabole, grâce à son réflecteur", "Non, elle émet beaucoup moins dans toutes les directions"],
    explanation: "Si elle émet plus dans sa direction principale, elle émet moins ailleurs. La moyenne de son gain sur toutes les directions vaut 1."
  },
  {
    question: "Comment s'appelle la représentation du gain d'une antenne en fonction de la direction ?",
    correct: "Le diagramme de directivité (ou de rayonnement)",
    wrong: ["Le bilan de liaison (ou bilan de puissance)", "L'ellipsoïde de Fresnel (ou zone de Fresnel)", "Le diagramme de l'œil (ou diagramme de phase)"],
    explanation: "Il est généralement tracé en coordonnées polaires, parfois en 3D."
  },
  {
    question: "Quelle relation lie la surface effective S_e et le gain g d'une antenne ?",
    correct: "S_e = g · λ² / (4π)",
    wrong: ["S_e = g · 4π / λ²", "S_e = g / λ", "S_e = 4π · g · λ"],
    explanation: "Plus l'antenne a de gain, plus elle « capte » de surface. Pour une antenne isotrope (g = 1), S_e = λ² / 4π."
  },
  {
    question: "Pour une antenne de grande surface (parabole, patch), la surface effective vaut…",
    correct: "S_e = r · S (rendement × surface apparente)",
    wrong: ["S_e = λ² / 4π (comme une antenne isotrope)", "S_e = S / r (surface divisée par le rendement)", "S_e = g · S (gain × surface apparente)"],
    explanation: "Elle dépend surtout des dimensions de l'antenne et non de λ. Son gain vaut alors g = r · (πD/λ)² pour une parabole."
  },
  {
    question: "Où place-t-on l'antenne réceptrice d'une parabole ?",
    correct: "Au foyer de la parabole",
    wrong: ["Au centre du réflecteur", "Derrière le réflecteur", "N'importe où devant"],
    explanation: "Le réflecteur métallique concentre le rayonnement venant de l'axe vers le foyer."
  },
  {
    question: "Qu'est-ce qu'une antenne patch ?",
    correct: "Plusieurs antennes résonantes imprimées, reliées pour que les signaux arrivent en phase",
    wrong: ["Une antenne fouet très courte, montée sur un circuit imprimé", "Un réflecteur parabolique en plastique qui concentre l'onde", "Un câble coaxial dénudé sur un quart de longueur d'onde"],
    explanation: "Les éléments sont séparés d'un plan de masse par un diélectrique. La longueur des lignes est calculée pour que les signaux s'additionnent."
  },
  {
    question: "Quelle est la longueur d'une antenne résonante (demi-onde) ?",
    correct: "λ / 2",
    wrong: ["λ", "2λ", "λ / 10"],
    explanation: "Son impédance est réelle (purement résistive) : c'est une antenne optimale."
  },
  {
    question: "Dans une antenne Yagi, comment se comportent les éléments non reliés au câble ?",
    correct: "Ils captent et réémettent le rayonnement pour qu'il s'additionne sur le dipôle",
    wrong: ["Ils absorbent les interférences venant de l'arrière de l'antenne", "Ils sont alimentés par le câble pour émettre plus fort", "Ils servent seulement de support mécanique au dipôle"],
    explanation: "Directeurs et réflecteur sont dimensionnés et placés pour que le rayonnement réémis arrive en phase sur l'antenne demi-onde."
  },
  {
    question: "Comment définit-on l'affaiblissement A d'une liaison radio ?",
    correct: "A = 10 log (P_E / P_R)",
    wrong: ["A = 10 log (P_R / P_E)", "A = 20 log (P_E × P_R)", "A = P_E − P_R en watts"],
    explanation: "P_E est très supérieure à P_R, donc A est toujours positif."
  },
  {
    question: "Quelle est la formule de l'affaiblissement en espace libre entre deux antennes isotropes ?",
    correct: "A_iso = 20 log (4π l / λ)",
    wrong: ["A_iso = 10 log (4π l / λ)", "A_iso = 20 log (λ / 4π l)", "A_iso = 20 log (4π λ / l)"],
    explanation: "L'affaiblissement dépend du rapport l / λ : il augmente avec la distance."
  },
  {
    question: "Avec deux antennes directives de gains G_E et G_R, l'affaiblissement de la liaison vaut…",
    correct: "A = A_iso − G_E − G_R",
    wrong: ["A = A_iso + G_E + G_R", "A = A_iso × G_E × G_R", "A = G_E + G_R"],
    explanation: "Les gains des antennes réduisent l'affaiblissement (tout en dB)."
  },
  {
    question: "Quel rayon fictif de la Terre utilise-t-on pour les faisceaux hertziens ?",
    correct: "8 500 km",
    wrong: ["6 400 km", "36 000 km", "4 000 km"],
    explanation: "L'air courbe les faisceaux vers le bas. On simplifie avec des faisceaux droits et une Terre de 8 500 km de rayon."
  },
  {
    question: "Quelle hauteur faut-il pour contourner la courbure terrestre entre deux antennes distantes de l ?",
    correct: "h ≈ l² / (8R)",
    wrong: ["h ≈ l / (8R)", "h ≈ 8R / l²", "h ≈ l² × 8R"],
    explanation: "Exemple : pour 30 km, h ≈ 30² / (8 × 8 500) km ≈ 13 m."
  },
  {
    question: "Pourquoi faut-il dégager l'ellipsoïde de Fresnel ?",
    correct: "Un obstacle dedans renvoie une onde en opposition de phase qui affaiblit le signal",
    wrong: ["Il contient le satellite, qu'il ne faut surtout pas masquer", "Un obstacle dedans amplifie le signal et sature le récepteur", "Il protège le faisceau de la pluie et du brouillard"],
    explanation: "Le rayon réfléchi est déphasé d'une demi-longueur d'onde et se soustrait au rayon direct."
  },
  {
    question: "Lequel de ces rôles n'est PAS celui d'un transpondeur de satellite ?",
    correct: "Démoduler et stocker les données",
    wrong: ["Recevoir et amplifier le signal montant", "Changer la fréquence", "Émettre le signal descendant"],
    explanation: "Un transpondeur reçoit, amplifie, change de fréquence et réémet."
  },
  {
    question: "À quelle altitude se trouve un satellite géostationnaire ?",
    correct: "Environ 36 000 km",
    wrong: ["Environ 550 km", "Environ 20 000 km", "Environ 384 000 km"],
    explanation: "Il fait un tour en 24 h et reste donc fixe par rapport au sol, à la verticale de l'équateur."
  },
  {
    question: "Quel est un inconvénient des satellites géostationnaires ?",
    correct: "Une latence d'au moins 200 ms aller-retour",
    wrong: ["Ils se déplacent dans le ciel", "Ils couvrent mal l'équateur", "Ils sont très proches de la Terre"],
    explanation: "Ils sont aussi coûteux à mettre en orbite, demandent des antennes à fort gain et ne couvrent pas les zones polaires."
  },
  {
    question: "À quelle altitude orbitent les satellites Starlink ?",
    correct: "Environ 550 km (orbite basse)",
    wrong: ["Environ 36 000 km", "Environ 20 000 km", "Environ 5 000 km"],
    explanation: "Orbite basse = moins de 2 000 km. Les systèmes de positionnement (GPS, Galileo) sont en orbite moyenne, vers 20 000 km."
  },
  {
    question: "La vitesse de rotation d'un satellite autour de la Terre dépend-elle de sa masse ?",
    correct: "Non, elle dépend seulement de son altitude",
    wrong: ["Oui, plus il est lourd plus il va vite", "Oui, plus il est lourd plus il va lentement", "Elle dépend de sa fréquence d'émission"],
    explanation: "En égalant poids et force centrifuge, la masse du satellite se simplifie. Plus il est haut, plus il met de temps à faire le tour."
  }
]);
