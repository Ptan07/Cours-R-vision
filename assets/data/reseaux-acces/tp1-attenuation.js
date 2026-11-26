/* TP 1 : mesures d'atténuation sur fibre optique */
RC.registerQuiz("reseaux-acces", "tp1-attenuation", [
  {
    question: "Comment nettoie-t-on un connecteur optique ?",
    correct: "Uniquement au gaz comprimé",
    wrong: ["Avec un chiffon humide", "En soufflant dessus", "Avec le doigt"],
    explanation: "Il ne faut jamais toucher l'extrémité, et toujours remettre le capuchon protège-poussière."
  },
  {
    question: "Pourquoi ne faut-il jamais regarder dans une fibre optique ?",
    correct: "La lumière infrarouge est invisible mais peut endommager l'œil",
    wrong: ["La lumière visible est si forte qu'elle éblouit", "La fibre émet des rayons radioactifs dangereux", "Le verre peut se briser et projeter des éclats"],
    explanation: "On ne voit pas si une fibre est allumée : il faut toujours considérer qu'elle l'est."
  },
  {
    question: "Quelle couleur a un connecteur SC/APC ?",
    correct: "Vert",
    wrong: ["Bleu", "Noir", "Rouge"],
    explanation: "SC/PC = bleu, SC/APC = vert."
  },
  {
    question: "Source à −7 dBm. Que vaut sa puissance en mW ?",
    correct: "Environ 0,2 mW",
    wrong: ["Environ 7 mW", "Environ 0,7 mW", "Environ 0,02 mW"],
    explanation: "−7 dBm = −10 dBm + 3 dB : 0,1 mW × 2 = 0,2 mW. On peut le faire sans calculatrice."
  },
  {
    question: "Que fait le photomètre quand on règle le niveau reçu comme référence ?",
    correct: "Il affiche ensuite des dB : l'atténuation par rapport à cette référence",
    wrong: ["Il affiche la puissance en watts au lieu des dBm", "Il règle automatiquement la source à 0 dBm", "Il bascule sur une autre longueur d'onde de mesure"],
    explanation: "C'est la mesure par insertion : on mesure seulement la perte de l'élément ajouté."
  },
  {
    question: "L'atténuateur « 1 dB » mesure 0,87 dB. Quelle part de la puissance reste en sortie ?",
    correct: "Environ 82 %",
    wrong: ["Environ 13 %", "Environ 99 %", "Environ 50 %"],
    explanation: "P_S / P_E = 10^(−0,87/10) ≈ 0,82."
  },
  {
    question: "Quelle est l'atténuation théorique d'un splitter 1×8 ?",
    correct: "Environ 9 dB",
    wrong: ["Environ 8 dB", "Environ 3 dB", "Environ 15 dB"],
    explanation: "10 log(8) = 9 dB. On a mesuré environ 10 dB : la différence vient des pertes propres au composant (environ 1 dB)."
  },
  {
    question: "Si on inverse la source et le photomètre sur un splitter, l'atténuation…",
    correct: "reste la même : le splitter est passif et réciproque",
    wrong: ["est multipliée par 8 : une entrée devient 8 sorties", "devient nulle : le splitter ne divise que dans un sens", "est divisée par 2 : la lumière ne passe qu'une fois"],
    explanation: "La perte ne dépend pas du sens de passage."
  },
  {
    question: "Quelle atténuation a-t-on mesurée environ pour le splitter 1×32 ?",
    correct: "Environ 15,7 dB",
    wrong: ["Environ 32 dB", "Environ 9 dB", "Environ 3,2 dB"],
    explanation: "Théorie : 10 log(32) = 15 dB, plus les pertes du composant."
  },
  {
    question: "Quelle est la vitesse de la lumière dans la fibre du réflectomètre (n = 1,4776) ?",
    correct: "Environ 2,03·10⁸ m/s",
    wrong: ["3·10⁸ m/s", "Environ 4,43·10⁸ m/s", "Environ 1,48·10⁸ m/s"],
    explanation: "v = c / n = 3·10⁸ / 1,4776 ≈ 2,03·10⁸ m/s."
  },
  {
    question: "Une impulsion dure 10 ns. Quelle est la résolution du réflectomètre ?",
    correct: "Environ 2 m",
    wrong: ["Environ 20 cm", "Environ 20 m", "Environ 2 km"],
    explanation: "Longueur de l'impulsion = v × t = 2,03·10⁸ × 10·10⁻⁹ ≈ 2,03 m. Deux défauts plus proches ne sont pas distingués."
  },
  {
    question: "Un réflectomètre est-il adapté pour tester une jarretière de 2 m ?",
    correct: "Non, sa résolution (environ 2 m) est trop large ; il convient aux longues distances",
    wrong: ["Oui, c'est justement fait pour les cordons courts", "Oui, à condition d'enlever la fibre amorce", "Oui, mais seulement en mesurant à 1550 nm"],
    explanation: "Il sert pour des fibres de plus de quelques dizaines de mètres, jusqu'à des centaines de km."
  },
  {
    question: "Lequel de ces éléments provoque un écho (pic) sur la trace du réflectomètre ?",
    correct: "Un connecteur avec une lame d'air",
    wrong: ["Une soudure par fusion", "Une courbure de la fibre", "Un étirement de la fibre"],
    explanation: "Un écho vient d'une variation brusque d'indice (connecteur, fin de fibre). Soudure, courbure ou étirement donnent un simple affaiblissement."
  },
  {
    question: "Quelle longueur de fibre amorce a été mesurée dans le TP ?",
    correct: "Environ 528 m",
    wrong: ["Environ 30 m", "Environ 5 km", "Environ 50 m"],
    explanation: "Le réflectomètre a mesuré 527,8 m. Elle doit faire au moins 500 m, plus que la zone morte."
  },
  {
    question: "Le défaut de la fibre B fait perdre environ 3,3 dB sans pic. Quelle interprétation donne SmartLink ?",
    correct: "Une mauvaise épissure",
    wrong: ["Un connecteur sale", "Une fin de fibre", "Un gainer"],
    explanation: "Pas de pic = pas de réflexion : c'est un événement non réfléchissant, ici une épissure de mauvaise qualité."
  },
  {
    question: "Le réflectomètre émet par défaut à…",
    correct: "1310 nm",
    wrong: ["850 nm", "1490 nm", "650 nm"],
    explanation: "Il faut vérifier la longueur d'onde avant la mesure, et la régler à la même valeur sur la source et le photomètre."
  }
]);
