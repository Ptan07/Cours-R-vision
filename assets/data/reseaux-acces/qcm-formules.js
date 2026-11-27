/* QCM « Quelle formule utiliser ? » : situation d'exercice → bonne formule (voir formules.html) */
RC.registerQuiz("reseaux-acces", "qcm-formules", [
  {
    question: "On te donne une fréquence de 900 MHz et on demande la longueur d'un dipôle. Que calcules-tu en premier ?",
    correct: "λ = c / f, puis λ / 2",
    wrong: ["λ = c × f, puis λ × 2", "v = c / n, puis v / 2", "A = 20·log(4πd / λ)"],
    explanation: "λ = 300 / 900 ≈ 0,33 m, puis le dipôle (demi-onde) fait λ/2 ≈ 17 cm."
  },
  {
    question: "Un réflectomètre reçoit un écho 5 µs après l'impulsion. Quelle formule donne la distance du défaut ?",
    correct: "d = (c / n) × t / 2",
    wrong: ["d = (c / n) × t", "d = c × t × 2", "d = t / (c × n)"],
    explanation: "La lumière fait un aller-retour : on divise par 2. Ici d ≈ 2,03·10⁸ × 5·10⁻⁶ / 2 ≈ 507 m."
  },
  {
    question: "On te demande combien de temps la lumière met pour parcourir 15 km de fibre (n = 1,47). Quelle formule ?",
    correct: "t = L × n / c",
    wrong: ["t = L × c / n", "t = L / (n × c)", "t = 2 × L × n / c"],
    explanation: "t = distance / vitesse, avec v = c / n. Ici, il n'y a pas d'aller-retour : pas de division par 2."
  },
  {
    question: "Une puissance vaut −20 dBm. Comment la passer en mW ?",
    correct: "P = 10^(−20/10) mW",
    wrong: ["P = 10^(−20/20) mW", "P = −20 / 10 mW", "P = 10 × log(−20) mW"],
    explanation: "P(mW) = 10^(P_dBm / 10) = 10⁻² = 0,01 mW."
  },
  {
    question: "On compare deux tensions de 2 mV et 20 mV. Quelle formule donne l'écart en dB ?",
    correct: "20·log(20 / 2)",
    wrong: ["10·log(20 / 2)", "20 − 2", "log(20) − log(2)"],
    explanation: "Pour des tensions c'est 20·log (car P ∝ U²). Ici 20·log(10) = 20 dB."
  },
  {
    question: "Une liaison fibre a 12 km à 0,35 dB/km, 2 connecteurs et un splitter 1/16. Comment trouves-tu la perte totale ?",
    correct: "On additionne 12 × 0,35 + connecteurs + 10·log(16)",
    wrong: ["On multiplie toutes les pertes entre elles", "On prend seulement 10·log(16)", "On additionne les puissances en mW"],
    explanation: "En dB, les pertes s'additionnent. Le splitter 1/16 coûte 10·log(16) ≈ 12 dB."
  },
  {
    question: "Quelle formule donne l'atténuation théorique d'un splitter 1×64 ?",
    correct: "A = 10·log(64)",
    wrong: ["A = 20·log(64)", "A = 64 × 3 dB", "A = 10^(64/10)"],
    explanation: "10·log(64) ≈ 18 dB : 6 divisions par 2, soit 6 × 3 dB."
  },
  {
    question: "On lit sur une trace OTDR −8 dB à 2 km et −11 dB à 12 km. Que calcules-tu pour avoir l'atténuation de la fibre ?",
    correct: "La pente : (11 − 8) / (12 − 2) en dB/km",
    wrong: ["11 × 12 en dB/km", "(11 + 8) / 2 en dB", "10·log(11 / 8) en dB"],
    explanation: "α = ΔA / ΔL = 3 / 10 = 0,3 dB/km."
  },
  {
    question: "On demande la puissance par m² à 2 km d'un émetteur isotrope de 10 W. Quelle formule ?",
    correct: "p = P / (4π d²)",
    wrong: ["p = P / (2π d)", "p = P × 4π d²", "p = P / d"],
    explanation: "La puissance s'étale sur une sphère de surface 4π d²."
  },
  {
    question: "Une antenne de réception a une surface effective de 0,2 m² et reçoit 50 nW/m². Comment obtiens-tu la puissance captée ?",
    correct: "P_R = S_e × p",
    wrong: ["P_R = p / S_e", "P_R = S_e + p", "P_R = 4π × S_e / p"],
    explanation: "Des m² × des W/m² donnent des W : 0,2 × 50 = 10 nW."
  },
  {
    question: "On connaît le gain g d'une antenne et λ. Quelle formule donne sa surface effective ?",
    correct: "S_e = g λ² / (4π)",
    wrong: ["S_e = 4π / (g λ²)", "S_e = g λ / 2", "S_e = π D² / 4"],
    explanation: "πD²/4 est la surface d'un disque : elle sert seulement pour une parabole (multipliée par le rendement)."
  },
  {
    question: "Faisceau hertzien de 40 km à 8 GHz : quelle formule donne l'affaiblissement dû à la distance ?",
    correct: "A_iso = 20·log(4π d / λ)",
    wrong: ["A_iso = 10·log(4π d / λ)", "A_iso = 20·log(λ / 4π d)", "A_iso = d² / 8R"],
    explanation: "Avec d = 40 000 m et λ = 3,75 cm, on trouve environ 142,5 dB."
  },
  {
    question: "On veut la hauteur minimale des pylônes pour une liaison de 50 km à cause de la courbure de la Terre. Quelle formule ?",
    correct: "h = l² / (8R) avec R = 8 500 km",
    wrong: ["h = l² / (8R) avec R = 6 400 km", "h = l / (8R)", "h = 20·log(4π l / λ)"],
    explanation: "On prend le rayon fictif de 8 500 km : h ≈ 50 000² / (8 × 8,5·10⁶) ≈ 37 m."
  },
  {
    question: "On donne une PIRE de 50 dBW et un gain d'antenne de 30 dBi. Comment trouver la puissance de l'émetteur ?",
    correct: "P = PIRE − G = 20 dBW",
    wrong: ["P = PIRE + G = 80 dBW", "P = PIRE × G = 1 500 dBW", "P = PIRE / G ≈ 1,7 dBW"],
    explanation: "En dB, PIRE = P + G, donc P = PIRE − G. 20 dBW = 100 W."
  },
  {
    question: "Quelle formule donne le gain d'une parabole de diamètre D et de rendement r ?",
    correct: "g = r × (π D / λ)²",
    wrong: ["g = r × π D / λ", "g = (λ / π D)²", "g = r × D² / 4π"],
    explanation: "On égale les deux expressions de la surface effective : g λ² / 4π = r π D² / 4."
  },
  {
    question: "Une antenne de 75 Ω est branchée sur un câble de 50 Ω. Que calcules-tu pour connaître le TOS ?",
    correct: "TOS = |75 − 50| / (75 + 50)",
    wrong: ["TOS = 75 / 50", "TOS = (75 + 50) / |75 − 50|", "TOS = 75 × 50"],
    explanation: "TOS = 25 / 125 = 0,2. Le ROS, lui, vaut 75 / 50 = 1,5."
  },
  {
    question: "Le TOS vaut 0,4. Comment trouves-tu la part de puissance réfléchie ?",
    correct: "TOS² = 0,16, soit 16 %",
    wrong: ["TOS = 0,4, soit 40 %", "1 − TOS = 0,6, soit 60 %", "√TOS ≈ 0,63, soit 63 %"],
    explanation: "Le TOS est un rapport de tensions : pour la puissance, on le met au carré."
  },
  {
    question: "Le TOS vaut 0,5. Quelle formule donne le ROS ?",
    correct: "ROS = (1 + TOS) / (1 − TOS)",
    wrong: ["ROS = (1 − TOS) / (1 + TOS)", "ROS = TOS²", "ROS = 1 / TOS"],
    explanation: "ROS = 1,5 / 0,5 = 3. Le ROS est toujours supérieur ou égal à 1."
  },
  {
    question: "Un signal de 0 dBm arrive sur une charge de 50 Ω. Comment trouves-tu la tension efficace ?",
    correct: "U = √(P × R), avec P en W",
    wrong: ["U = P × R", "U = P / R", "U = 20·log(P)"],
    explanation: "P = U² / R, donc U = √(0,001 × 50) ≈ 0,224 V."
  },
  {
    question: "Un signal audio va jusqu'à 7 kHz. Quelle règle donne la fréquence d'échantillonnage minimale ?",
    correct: "f_e > 2 × 7 kHz (Shannon)",
    wrong: ["f_e > 7 kHz / 2", "f_e = 7 kHz × 8 bits", "f_e = 1 / 7 kHz"],
    explanation: "Il faut plus de 14 kHz. On prend en pratique 16 kHz (voix « HD »)."
  },
  {
    question: "Un codec envoie 16 bits par échantillon à 8 000 échantillons/s. Quelle formule donne son débit ?",
    correct: "D = 16 × 8 000 bit/s",
    wrong: ["D = 16 / 8 000 bit/s", "D = 8 000 / 16 bit/s", "D = 16 + 8 000 bit/s"],
    explanation: "Bits par échantillon × échantillons par seconde = 128 kbit/s."
  },
  {
    question: "Un paquet RTP fait 200 octets en-têtes compris, à raison de 50 paquets/s. Comment trouves-tu le débit brut ?",
    correct: "200 × 8 × 50 bit/s",
    wrong: ["200 × 50 bit/s", "200 / 8 × 50 bit/s", "200 × 8 / 50 bit/s"],
    explanation: "On passe les octets en bits (× 8), puis on multiplie par le nombre de paquets par seconde : 80 kbit/s."
  },
  {
    question: "Combien d'octets contient une trame de 125 µs à 1,24416 Gbit/s ? Quelle formule ?",
    correct: "N = D × T / 8",
    wrong: ["N = D / T × 8", "N = D × T × 8", "N = T / D / 8"],
    explanation: "1,24416·10⁹ × 125·10⁻⁶ / 8 = 19 440 octets (trame montante GPON)."
  },
  {
    question: "Un mobile 4G a un Timing Advance de 12. Comment estimes-tu sa distance au relais ?",
    correct: "d ≈ 12 × 78 m",
    wrong: ["d ≈ 12 / 78 m", "d ≈ 12 × 3,7 µs", "d ≈ 12 × 550 m"],
    explanation: "En 4G, chaque cran de TA vaut environ 78 m : d ≈ 936 m. (550 m, c'est environ un cran de TA en 2G.)"
  },
  {
    question: "Une perte vaut 1,5 dB. Quelle formule donne la part de puissance qui passe ?",
    correct: "10^(−1,5/10)",
    wrong: ["10^(1,5/10)", "1 − 1,5 / 10", "10·log(1,5)"],
    explanation: "10^(−0,15) ≈ 0,71, soit 71 % de la puissance qui passe."
  },
  {
    question: "On veut savoir au bout de combien de km une fibre à 0,25 dB/km perd la moitié de la puissance. Quelle formule ?",
    correct: "L = 3 dB / 0,25 dB/km",
    wrong: ["L = 0,25 / 3 km", "L = 50 % / 0,25 km", "L = 10·log(2) × 0,25 km"],
    explanation: "Moitié de la puissance = 3 dB, donc L = 3 / 0,25 = 12 km."
  }
]);
