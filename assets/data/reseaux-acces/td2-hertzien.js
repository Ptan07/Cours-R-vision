/* TD 2 : liaisons hertziennes */
RC.registerQuiz("reseaux-acces", "td2-hertzien", [
  {
    question: "Quelle est la longueur d'onde à 100 MHz (radio FM) ?",
    correct: "3 m",
    wrong: ["30 cm", "30 m", "3 cm"],
    explanation: "λ = c / f = 3·10⁸ / 10⁸ = 3 m."
  },
  {
    question: "Quelle est la taille d'une antenne λ/2 pour la TNT à 600 MHz ?",
    correct: "25 cm",
    wrong: ["50 cm", "1,5 m", "7,5 cm"],
    explanation: "λ = 3·10⁸ / 6·10⁸ = 50 cm, donc λ/2 = 25 cm."
  },
  {
    question: "Quelle est la longueur d'onde de la TV satellite à 10 GHz ?",
    correct: "3 cm",
    wrong: ["30 cm", "3 mm", "1,5 cm"],
    explanation: "Si f est multipliée par 100 (100 MHz → 10 GHz), λ est divisée par 100 : 3 m → 3 cm."
  },
  {
    question: "Quelle est la puissance surfacique isotrope à 5 km d'un émetteur de 50 W ?",
    correct: "Environ 159 nW/m²",
    wrong: ["Environ 159 µW/m²", "Environ 10 mW/m²", "Environ 1,59 nW/m²"],
    explanation: "p = P / (4π d²) = 50 / (4π × 5 000²) ≈ 1,59·10⁻⁷ W/m²."
  },
  {
    question: "Une antenne de 3 dBi multiplie la puissance surfacique dans son axe par environ…",
    correct: "2",
    wrong: ["3", "30", "1,3"],
    explanation: "10^(3/10) ≈ 2. 159 nW/m² devient donc environ 318 nW/m²."
  },
  {
    question: "Comment calcule-t-on la puissance reçue par une antenne de surface effective S_e ?",
    correct: "P_R = S_e × p (puissance surfacique)",
    wrong: ["P_R = p / S_e (puissance surfacique)", "P_R = S_e + p (en dB comme en W)", "P_R = 4π × S_e × p (sphère complète)"],
    explanation: "Exemple du TD : 0,5 m² × 318 nW/m² = 159 nW."
  },
  {
    question: "Comment passe-t-on d'une tension en µV à des dBµV ?",
    correct: "V(dBµV) = 20 log(V / 1 µV)",
    wrong: ["V(dBµV) = 10 log(V / 1 µV)", "V(dBµV) = 20 log(V × 1 µV)", "V(dBµV) = V / 20"],
    explanation: "Pour une tension, on utilise 20 log. Exemple : 3 450 µV ≈ 70,8 dBµV."
  },
  {
    question: "Quel est le gain d'une parabole de diamètre D et de rendement r ?",
    correct: "g = r · (πD / λ)²",
    wrong: ["g = r · πD / λ", "g = (λ / πD)²", "g = r · D² / 4π"],
    explanation: "On égale g·λ²/(4π) et r·πD²/4. Le gain augmente avec le diamètre et la fréquence."
  },
  {
    question: "Si on double la fréquence d'un faisceau hertzien, comment évolue l'affaiblissement total entre deux paraboles fixes ?",
    correct: "Il diminue de 6 dB",
    wrong: ["Il augmente de 6 dB", "Il ne change pas", "Il augmente de 12 dB"],
    explanation: "A_iso augmente de 6 dB, mais chaque parabole gagne 6 dB. Résultat : −6 dB (71,6 → 65,6 dB dans le TD)."
  },
  {
    question: "Pourquoi l'atmosphère atténue-t-elle beaucoup plus à 20 GHz qu'à 10 GHz ?",
    correct: "La vapeur d'eau a un pic d'absorption vers 22 GHz",
    wrong: ["L'oxygène absorbe tout au-dessus de 15 GHz", "Les paraboles sont moins efficaces", "La Terre est courbe"],
    explanation: "Par beau temps : environ 0,33 dB à 10 GHz et 2,7 dB à 20 GHz, sur 30 km."
  },
  {
    question: "En cas d'orage sur 30 km, quelle fréquence garde la liaison (émetteur 20 W, sensibilité −105 dBm) ?",
    correct: "10 GHz seulement",
    wrong: ["20 GHz seulement", "Les deux", "Aucune"],
    explanation: "10 GHz : −88,9 dBm > −105 dBm (16 dB de marge). 20 GHz : environ −295 dBm, la liaison est coupée."
  },
  {
    question: "Quelle puissance représentent 20 W en dBm ?",
    correct: "43 dBm",
    wrong: ["13 dBm", "20 dBm", "200 dBm"],
    explanation: "10 log(20 000 mW) ≈ 43 dBm."
  },
  {
    question: "Comment mesure-t-on l'angle d'ouverture à −3 dB sur un diagramme de rayonnement ?",
    correct: "Entre les deux directions où le lobe principal coupe le cercle 3 dB sous son maximum",
    wrong: ["Entre le lobe avant et le lobe arrière de l'antenne", "Entre les deux points où le lobe touche le cercle 0 dB", "Entre les deux premiers zéros du lobe principal"],
    explanation: "Pour l'antenne GSM du TD, on trouve environ 30°."
  },
  {
    question: "Quelle est la PIRE d'une antenne de 13 dBi alimentée avec 2 W ?",
    correct: "Environ 40 W (46 dBm)",
    wrong: ["Environ 26 W", "Environ 15 W", "Environ 2 W"],
    explanation: "PIRE = P × g = 2 × 10^1,3 ≈ 40 W. En dB : 33 dBm + 13 dB = 46 dBm."
  },
  {
    question: "Un rapport avant/arrière de 17 dB correspond à un rapport de puissance d'environ…",
    correct: "50",
    wrong: ["17", "170", "5"],
    explanation: "10^1,7 ≈ 50 : l'antenne émet environ 50 fois plus vers l'avant que vers l'arrière."
  },
  {
    question: "Un transpondeur a une PIRE de 53 dBW avec un cornet de 33 dBi. Quelle est sa puissance ?",
    correct: "100 W",
    wrong: ["20 W", "86 W", "1 000 W"],
    explanation: "P = PIRE − G = 53 − 33 = 20 dBW, soit 10² = 100 W."
  },
  {
    question: "Quel est l'affaiblissement en espace libre à 12 GHz sur 36 000 km ?",
    correct: "Environ 205 dB",
    wrong: ["Environ 142 dB", "Environ 105 dB", "Environ 305 dB"],
    explanation: "λ = 2,5 cm. A_iso = 20 log(4π × 3,6·10⁷ / 0,025) ≈ 205,2 dB."
  },
  {
    question: "Quel gain minimal faut-il pour la parabole satellite du TD (P_R min = −120 dBW, PIRE = 53 dBW, A_iso = 205,2 dB) ?",
    correct: "Environ 32,2 dBi",
    wrong: ["Environ 30,2 dBi", "Environ 12 dBi", "Environ 52 dBi"],
    explanation: "G_R = P_R − PIRE + A_iso = −120 − 53 + 205,2 = 32,2 dBi. Le corrigé d'origine (30,2 dBi) reprenait de mauvaises valeurs."
  },
  {
    question: "Quel diamètre minimal de parabole (rendement 50 %) faut-il pour 32,2 dBi à 12 GHz ?",
    correct: "Environ 46 cm",
    wrong: ["Environ 36 cm", "Environ 1,2 m", "Environ 10 cm"],
    explanation: "D = (λ/π) × √(g/r) ≈ 0,46 m. En pratique on installe une parabole de 60 cm."
  }
]);
