/* TD 1 : fibres optiques et boucle locale */
RC.registerQuiz("reseaux-acces", "td1-fibre", [
  {
    question: "Combien de fois le bleu (450 nm) est-il plus diffusé que le rouge (700 nm) ?",
    correct: "Environ 6 fois",
    wrong: ["Environ 1,5 fois", "Environ 2 fois", "Environ 60 fois"],
    explanation: "La diffusion varie en 1/λ⁴ : (700 / 450)⁴ ≈ 1,56⁴ ≈ 5,9."
  },
  {
    question: "De quelle couleur serait le ciel en plein jour sans atmosphère ?",
    correct: "Noir",
    wrong: ["Bleu", "Blanc", "Rouge"],
    explanation: "Rien ne diffuserait la lumière, comme sur la Lune. Le soleil serait un disque blanc."
  },
  {
    question: "Pourquoi le soleil couchant paraît-il rouge ?",
    correct: "Le bleu a été diffusé hors du faisceau pendant la longue traversée de l'air",
    wrong: ["L'air absorbe surtout le bleu quand il fait plus frais le soir", "Le soleil émet davantage de rouge en fin de journée", "La lumière est réfractée et colorée par la surface de la mer"],
    explanation: "Au coucher, la lumière traverse beaucoup plus d'air. Il ne reste que les grandes longueurs d'onde (jaune, orange, rouge)."
  },
  {
    question: "Une vitre de 4 mm absorbe 1 % de la lumière. Quelle est son atténuation ?",
    correct: "Environ 0,044 dB",
    wrong: ["Environ 1 dB", "Environ 0,44 dB", "Environ 4 dB"],
    explanation: "A = −10 log(0,99) = 0,0436 dB, soit environ 0,011 dB/mm."
  },
  {
    question: "Quelle atténuation correspond à une puissance divisée par 2 ?",
    correct: "3 dB",
    wrong: ["2 dB", "6 dB", "10 dB"],
    explanation: "10 log(2) = 3,01 dB. Repères : 10 dB = ×10, 20 dB = ×100."
  },
  {
    question: "Avec 0,3 dB/km, quelle longueur de fibre divise la puissance par 2 ?",
    correct: "Environ 10 km",
    wrong: ["Environ 1 km", "Environ 3 km", "Environ 100 km"],
    explanation: "L = 3,01 / 0,3 ≈ 10 km. Il faut seulement 27,6 cm de verre à vitre pour la même perte !"
  },
  {
    question: "Pourquoi le connecteur d'émission perd-il plus (0,86 dB) que celui de réception (0,3 dB) ?",
    correct: "Il faut injecter la lumière dans un cœur minuscule, alors que la photodiode est grande",
    wrong: ["La lumière est plus forte à l'émission, donc elle se perd plus", "Le connecteur de réception est un APC, qui perd moins", "La fibre amplifie le signal juste avant la réception"],
    explanation: "Le cœur monomode ne fait que 9 µm : le moindre décalage fait perdre de la lumière."
  },
  {
    question: "Quelle puissance représente −2,5 dBm ?",
    correct: "Environ 0,56 mW",
    wrong: ["Environ 2,5 mW", "Environ 0,25 mW", "Environ 1,78 mW"],
    explanation: "P = 10^(−2,5/10) mW = 10^(−0,25) mW ≈ 0,562 mW."
  },
  {
    question: "Quelle est la relation entre dBW et dBm ?",
    correct: "dBW = dBm − 30",
    wrong: ["dBW = dBm + 30", "dBW = dBm × 1000", "dBW = dBm − 3"],
    explanation: "1 W = 1 000 mW, et 10 log(1 000) = 30 dB."
  },
  {
    question: "Sensibilité −29,6 dBm, connecteur de réception 0,3 dB, marge 4 dB. Quelle puissance minimale faut-il avant le connecteur ?",
    correct: "−25,3 dBm",
    wrong: ["−33,9 dBm", "−29,6 dBm", "−25,9 dBm"],
    explanation: "P_r mini = −29,6 + 0,3 + 4 = −25,3 dBm."
  },
  {
    question: "Dans le bilan du TD (15 km à 0,5 dB/km, 20 soudures à 0,3 dB, 6 connecteurs à 0,5 dB, marge 0,1 dB/km), quelle est l'atténuation totale ?",
    correct: "18 dB",
    wrong: ["10,5 dB", "16,5 dB", "21,4 dB"],
    explanation: "7,5 (fibre) + 6 (soudures) + 3 (connecteurs) + 1,5 (marge de réparation) = 18 dB."
  },
  {
    question: "Sur une trace de réflectomètre, une marche vers le bas sans pic indique…",
    correct: "un événement non réfléchissant : soudure ou courbure",
    wrong: ["un événement réfléchissant : un connecteur", "la fin de la fibre (réflexion verre/air)", "une cassure nette de la fibre"],
    explanation: "Un pic suivi d'une marche = événement réfléchissant : connecteur, épissure mécanique ou cassure."
  },
  {
    question: "Une trace passe de −15 dB à 15 km à −20 dB à 30 km. Quelle est l'atténuation linéique ?",
    correct: "Environ 0,33 dB/km",
    wrong: ["Environ 0,5 dB/km", "Environ 3 dB/km", "Environ 0,15 dB/km"],
    explanation: "α = (20 − 15) / (30 − 15) = 5 / 15 ≈ 0,33 dB/km, valeur normale en monomode à 1310 nm."
  },
  {
    question: "Comment mesure-t-on la perte d'un événement sur une trace de réflectomètre ?",
    correct: "Écart vertical entre les droites avant et après, prolongées à l'abscisse de l'événement",
    wrong: ["La hauteur du pic de réflexion à l'endroit de l'événement", "La distance horizontale entre deux pics successifs", "La pente de la droite juste après l'événement"],
    explanation: "On ne tient pas compte du pic : c'est de la lumière réfléchie, pas une perte."
  },
  {
    question: "Quelle proportion de puissance franchit un événement de 2,5 dB ?",
    correct: "Environ 56 %",
    wrong: ["Environ 25 %", "Environ 75 %", "Environ 97,5 %"],
    explanation: "10^(−2,5/10) = 10^(−0,25) ≈ 0,56."
  },
  {
    question: "Une trace remonte de 1 dB après une soudure. Qu'est-ce que c'est ?",
    correct: "Un « gainer » : la seconde fibre rétrodiffuse plus que la première",
    wrong: ["Un amplificateur optique", "Une erreur de l'appareil impossible à expliquer", "Un connecteur APC"],
    explanation: "Une fibre passive n'amplifie pas. On obtient la vraie perte en mesurant dans les deux sens et en faisant la moyenne."
  },
  {
    question: "Pourquoi un connecteur APC est-il indispensable en FTTH ?",
    correct: "Son angle de 8° renvoie la lumière réfléchie hors du cœur",
    wrong: ["Il est moins cher que le PC", "Il est compatible avec tous les connecteurs", "Il amplifie le signal"],
    explanation: "Réflexion ≥ 60 dB contre environ 50 dB pour un UPC. Code couleur : APC vert, PC/UPC bleu."
  },
  {
    question: "Pourquoi les débits mesurés en salle ne dépassent-ils jamais 1 Gbit/s sur une fibre à 10 Gbit/s ?",
    correct: "Les cartes réseau et les commutateurs de la salle sont en Gigabit Ethernet",
    wrong: ["La fibre de la salle est défectueuse ou mal soudée", "L'atténuation de la fibre est trop forte à 10 Gbit/s", "Le GPON limite le débit à 1 Gbit/s par utilisateur"],
    explanation: "Le goulot est le réseau local. La fibre est aussi partagée par tout le campus."
  },
  {
    question: "Combien d'équipements optiques faut-il pour 32 abonnés en PON ?",
    correct: "33 (1 port OLT + 32 ONT)",
    wrong: ["64 (32 ports + 32 ONT)", "66 (2 + 32 + 32 ONT)", "32 (seulement les ONT)"],
    explanation: "P2P : 64 (32 ports + 32 ONT). Étoile active : 66. Le PON est le meilleur compromis coût/performances."
  },
  {
    question: "Quelle est l'atténuation théorique d'un coupleur 1/32 ?",
    correct: "Environ 15 dB",
    wrong: ["Environ 32 dB", "Environ 3 dB", "Environ 9 dB"],
    explanation: "A = 10 log(N) = 10 log(32) = 15,1 dB. Chaque division par 2 ajoute 3 dB."
  },
  {
    question: "Quelle est l'atténuation théorique d'un coupleur 1/128 ?",
    correct: "Environ 21 dB",
    wrong: ["Environ 12 dB", "Environ 18 dB", "Environ 128 dB"],
    explanation: "10 log(128) = 21,1 dB. Les vrais coupleurs ajoutent une perte d'excès de 0,5 à 1 dB par étage."
  },
  {
    question: "Combien d'octets contient une trame GPON de 125 µs à 2,48832 Gbit/s ?",
    correct: "38 880 octets",
    wrong: ["311 040 octets", "19 440 octets", "125 000 octets"],
    explanation: "2,48832·10⁹ × 125·10⁻⁶ = 311 040 bits, soit 311 040 / 8 = 38 880 octets."
  },
  {
    question: "Slot Start et Slot Stop sont codés sur 2 octets. Est-ce suffisant ?",
    correct: "Oui : 2¹⁶ = 65 536 valeurs, plus que les 38 880 octets d'une trame",
    wrong: ["Non : il faudrait 4 octets", "Non : on ne peut adresser que 256 octets", "Oui, mais seulement pour la moitié de la trame"],
    explanation: "On peut désigner n'importe quel octet, et même donner toute la trame à un seul T-Cont."
  },
  {
    question: "Quel est le plus petit débit qu'on peut allouer à un créneau GPON ?",
    correct: "64 kbit/s",
    wrong: ["8 kbit/s", "125 kbit/s", "1 Mbit/s"],
    explanation: "1 octet par trame × 8 000 trames/s = 8 bits × 8 000 = 64 kbit/s, soit un canal téléphonique."
  },
  {
    question: "Quel est le temps de parcours de la lumière sur 20 km de fibre (n = 1,48) ?",
    correct: "Environ 98,7 µs",
    wrong: ["Environ 66,7 µs", "Environ 9,87 µs", "Environ 197 ms"],
    explanation: "t = L × n / c = 20 000 × 1,48 / 3·10⁸ ≈ 98,7 µs. C'est presque une trame : il faut absolument régler l'émission (ranging)."
  },
  {
    question: "Comment l'OLT évite-t-il le chevauchement des bursts d'ONU situés à des distances différentes ?",
    correct: "Il mesure le temps aller-retour de chaque ONU (ranging) et lui impose un retard",
    wrong: ["Il attribue une longueur d'onde différente à chaque ONU", "Il augmente la puissance des ONU les plus éloignés", "Rien : le coupleur trie lui-même les bursts qui arrivent"],
    explanation: "C'est l'équivalent du Timing Advance en téléphonie mobile. Un petit intervalle de garde sépare aussi les bursts."
  }
]);
