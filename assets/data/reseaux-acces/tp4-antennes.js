/* TP 4 : antennes (diagrammes de rayonnement, ROS et TOS) */
RC.registerQuiz("reseaux-acces", "tp4-antennes", [
  {
    question: "Le banc d'antennes fonctionne à 5 GHz. Quelle est la longueur d'onde ?",
    correct: "6 cm",
    wrong: ["60 cm", "6 mm", "15 cm"],
    explanation: "λ = c / f = 3·10⁸ / 5·10⁹ = 0,06 m."
  },
  {
    question: "Quelle est la longueur du dipôle demi-onde à 5 GHz ?",
    correct: "3 cm",
    wrong: ["6 cm", "12 cm", "1,5 cm"],
    explanation: "l = λ / 2 = 6 / 2 = 3 cm."
  },
  {
    question: "Un dipôle a un gain de 2,1 dBi. Quel est son gain sans unité ?",
    correct: "Environ 1,62",
    wrong: ["2,1", "Environ 0,21", "Environ 21"],
    explanation: "g = 10^(2,1/10) = 10^0,21 ≈ 1,62."
  },
  {
    question: "Quelle est la surface effective du dipôle demi-onde à 5 GHz (g ≈ 1,62) ?",
    correct: "Environ 4,6 cm²",
    wrong: ["Environ 46 cm²", "Environ 0,46 cm²", "Environ 4,6 m²"],
    explanation: "S_e = g·λ² / (4π) = 1,62 × 0,06² / 12,57 ≈ 4,6·10⁻⁴ m²."
  },
  {
    question: "Quelle grandeur mesure-t-on pour tracer les diagrammes de rayonnement ?",
    correct: "Le champ électrique E",
    wrong: ["Le champ magnétique H", "La température", "Le courant dans le câble"],
    explanation: "On fait tourner l'antenne par pas de 1,25° ou 2,5° et on relève le niveau reçu."
  },
  {
    question: "Pourquoi place-t-on le dipôle à l'horizontale pour tracer son diagramme ?",
    correct: "En position verticale, il n'a pratiquement aucune directivité dans le plan mesuré",
    wrong: ["Pour ne pas casser la fixation fragile du mât", "Pour qu'elle émette plus fort en direction du cornet", "Parce que le logiciel ne sait mesurer que dans ce sens"],
    explanation: "La polarisation est donnée par la direction du champ électrique : dipôle horizontal = polarisation horizontale."
  },
  {
    question: "Comparée au dipôle, l'antenne Yagi est…",
    correct: "plus directive",
    wrong: ["moins directive", "isotrope", "identique"],
    explanation: "Les directeurs et le réflecteur concentrent le rayonnement vers l'avant. Les antennes TNT sont presque toujours des Yagi."
  },
  {
    question: "Comment les éléments d'une antenne patch sont-ils reliés ?",
    correct: "Par des lignes de même longueur pour que les signaux arrivent en phase",
    wrong: ["Par des câbles coaxiaux de longueurs différentes", "Ils ne sont pas reliés", "Par une diode"],
    explanation: "Plus il y a d'éléments, plus l'antenne est directive (patch 4 éléments > patch 1 élément)."
  },
  {
    question: "Quand une antenne rayonne-t-elle toute l'énergie reçue de l'émetteur ?",
    correct: "À sa fréquence de résonance, avec une impédance égale à celle de la ligne",
    wrong: ["Quand le câble coaxial est le plus long possible", "Quand la sortie du coupleur est en circuit ouvert", "Toujours, quelle que soit la fréquence utilisée"],
    explanation: "Sinon, une partie (jusqu'à 100 %) de l'énergie revient vers l'ampli."
  },
  {
    question: "Que sont les « ventres » d'une onde stationnaire ?",
    correct: "Les points où ondes incidente et réfléchie s'ajoutent (amplitude maximale)",
    wrong: ["Les points où elles s'annulent (amplitude minimale)", "Les deux extrémités du câble coaxial", "Les points où l'on branche l'oscilloscope"],
    explanation: "Aux nœuds, les ondes arrivent en opposition de phase : l'amplitude est minimale."
  },
  {
    question: "Comment calcule-t-on le TOS ?",
    correct: "TOS = U_réfléchie / U_incidente = |Z_A − Z_C| / (Z_A + Z_C)",
    wrong: ["TOS = U_incidente / U_réfléchie = (Z_A + Z_C) / |Z_A − Z_C|", "TOS = V_max / V_min, mesuré le long de la ligne", "TOS = Z_A × Z_C, exprimé en ohms"],
    explanation: "V_max / V_min, c'est le ROS. On a ROS = (1 + TOS) / (1 − TOS)."
  },
  {
    question: "Quelle part de la puissance une antenne renvoie-t-elle vers l'ampli ?",
    correct: "P_réfléchie = TOS² × P_incidente",
    wrong: ["P_réfléchie = TOS × P_incidente", "P_réfléchie = ROS × P_incidente", "P_réfléchie = P_incidente / TOS"],
    explanation: "Exemple : antenne de 100 Ω sur une ligne de 50 Ω, TOS = 1/3, donc environ 11 % réfléchis et 89 % rayonnés."
  },
  {
    question: "Quelle est la tension efficace d'un signal de 0 dBm sur 50 Ω ?",
    correct: "Environ 224 mV",
    wrong: ["Environ 1 V", "Environ 50 mV", "0 V"],
    explanation: "P = 1 mW. U = √(P × R) = √(10⁻³ × 50) ≈ 0,224 V."
  },
  {
    question: "Coupleur en circuit ouvert (rien en sortie) : que valent TOS et ROS ?",
    correct: "TOS = 1 (100 %) et ROS infini",
    wrong: ["TOS = 0 et ROS = 1", "TOS = 0,5 et ROS = 3", "TOS = 1 et ROS = 1"],
    explanation: "Toute la puissance revient vers l'ampli : on ne fait jamais fonctionner un ampli sans antenne."
  },
  {
    question: "Avec le bouchon de 50 Ω, que valent TOS et ROS (en théorie) ?",
    correct: "TOS = 0 et ROS = 1 : adaptation parfaite",
    wrong: ["TOS = 1 et ROS infini : tout est réfléchi", "TOS = 0,3 et ROS = 1,86 : 9 % réfléchis", "TOS = 0,5 et ROS = 3 : 25 % réfléchis"],
    explanation: "|50 − 50| / (50 + 50) = 0. Dans le TP on mesurait un TOS d'environ 5 % à cause des imperfections du coupleur."
  },
  {
    question: "Comment le bouchon de 50 Ω « rayonne »-t-il la puissance reçue ?",
    correct: "Il ne rayonne pas : il la transforme en chaleur (effet Joule)",
    wrong: ["Il la renvoie entièrement vers l'amplificateur", "Il l'émet dans l'air comme une antenne isotrope", "Il la stocke comme un condensateur"],
    explanation: "C'est une charge fictive : parfaitement adaptée, mais elle n'émet rien."
  },
  {
    question: "Bouchon de 93 Ω sur une ligne de 50 Ω : quelle part de la puissance est dissipée par le bouchon ?",
    correct: "Environ 91 %",
    wrong: ["Environ 30 %", "Environ 70 %", "100 %"],
    explanation: "TOS = 43 / 143 ≈ 0,30, donc TOS² ≈ 9 % réfléchis et 91 % dissipés. Attention : 30 %, c'est le TOS en tension, pas en puissance."
  },
  {
    question: "Le ROS vaut 3 et l'antenne a une impédance supérieure à 50 Ω. Quelle est son impédance ?",
    correct: "150 Ω",
    wrong: ["16,7 Ω", "53 Ω", "3 Ω"],
    explanation: "Z_A = Z_C × ROS = 50 × 3. Si Z_A < 50 Ω, on aurait Z_A = 50 / 3 ≈ 16,7 Ω."
  },
  {
    question: "Comment trouve-t-on la fréquence d'accord d'une antenne fouet ?",
    correct: "On cherche la fréquence où la tension réfléchie est minimale",
    wrong: ["On cherche la fréquence où la tension réfléchie est maximale", "On prend toujours 150 MHz", "On mesure la longueur du câble"],
    explanation: "À cette fréquence, le TOS est minimal, le ROS proche de 1 et Z_A ≈ 50 Ω."
  },
  {
    question: "Quelle longueur fait un fouet λ/4 accordé à 150 MHz ?",
    correct: "Environ 50 cm",
    wrong: ["Environ 2 m", "Environ 1 m", "Environ 5 cm"],
    explanation: "λ = 3·10⁸ / 1,5·10⁸ = 2 m, donc λ/4 = 50 cm."
  },
  {
    question: "Pourquoi l'analyseur de spectre en mode tracking + coupleur forme-t-il un TOS-mètre ?",
    correct: "U_incidente est constante, donc la courbe de U_réfléchie est proportionnelle au TOS",
    wrong: ["L'analyseur calcule directement l'impédance de l'antenne", "Le coupleur amplifie l'onde réfléchie de 20 dB", "Le générateur émet une seule fréquence fixe à 150 MHz"],
    explanation: "Les creux de la courbe sont les fréquences d'accord."
  },
  {
    question: "Que se passe-t-il quand on incline l'antenne ou qu'on approche la main ?",
    correct: "La fréquence d'accord se décale : l'environnement modifie l'impédance",
    wrong: ["Rien ne change, l'antenne est déjà accordée", "L'antenne se désaccorde définitivement", "Le générateur se met en sécurité et s'éteint"],
    explanation: "Une antenne doit donc être réglée sur place, dans sa position réelle d'utilisation."
  }
]);
