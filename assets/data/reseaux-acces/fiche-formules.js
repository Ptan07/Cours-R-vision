/* Fiche des formules : Réseaux d'accès (cours, TD et TP).
 *
 * Notation des formules (rendue par assets/js/math.js) :
 *   [a // b] → fraction a / b
 *   √{x}     → racine carrée
 *   _{x}     → indice      ^{x} → exposant
 */
RC.registerFiche("reseaux-acces", {
  /* Les formules « mères » : presque toutes les autres en découlent */
  meres: [
    { formule: "A = 10·log([P_{1} // P_{2}])", texte: "Les dB. Toutes les atténuations, les gains, les bilans et les dBm en découlent (20·log pour les tensions)." },
    { formule: "λ = [c // f]", texte: "La longueur d'onde. Elle donne la taille des antennes (λ/2, λ/4) et sert dans la surface effective et l'affaiblissement en espace libre." },
    { formule: "distance = vitesse × temps", texte: "Avec v = c/n dans une fibre. Elle donne le temps de trajet, le réflectomètre (÷ 2 pour l'aller-retour), la longueur d'une impulsion, le Timing Advance." },
    { formule: "p = [P // 4π·d^{2}]", texte: "La puissance s'étale sur une sphère. Avec la surface effective, elle donne la puissance reçue et l'affaiblissement en espace libre." },
    { formule: "débit = bits × (fois par seconde)", texte: "Codec, paquets RTP, trame GPON, canal 3G : on compte toujours des bits et on multiplie par une fréquence." }
  ],

  /* Les erreurs qui coûtent le plus de points */
  pieges: [
    "Oublier de diviser par 2 quand le signal fait un aller-retour (réflectomètre, écho, Timing Advance).",
    "Utiliser 10·log pour des tensions : c'est 20·log (et 10·log pour les puissances).",
    "Additionner deux puissances en dBm. On ajoute des dB à des dBm, jamais deux dBm ensemble.",
    "Garder des km avec des m, ou des MHz avec des Hz dans la même formule : convertis tout en unités de base (m, Hz, s, W) avant de calculer.",
    "Confondre le TOS (rapport de tensions) et la part de puissance réfléchie (TOS²).",
    "Oublier un connecteur : une jarretière, c'est 2 connecteurs.",
    "Prendre 6 400 km au lieu de 8 500 km pour la courbure de la Terre en faisceau hertzien.",
    "Oublier la marge de sécurité dans un bilan de liaison."
  ],

  familles: [
    {
      id: "db",
      titre: "Les décibels : la base de tout",
      intro: "Presque tous les calculs du module passent par les dB. Une fois ces formules maîtrisées, les bilans de liaison deviennent de simples additions et soustractions.",
      formules: [
        {
          id: "db-rapport",
          nom: "Rapport de puissances en dB",
          formule: "A_{dB} = 10·log([P_{1} // P_{2}])",
          variantes: ["[P_{1} // P_{2}] = 10^{A/10}"],
          lettres: [["P_{1}, P_{2}", "deux puissances, dans la même unité"], ["A_{dB}", "le rapport (gain ou atténuation), en dB"]],
          quand: "On te parle de gain, d'atténuation ou de perte « en dB », ou on te demande de passer de dB à « fois plus » (et inversement).",
          retenir: "10 pour les puissances. Repères à connaître par cœur : 3 dB = ×2, 10 dB = ×10, 20 dB = ×100, −3 dB = moitié de la puissance.",
          exemple: "Une vitre laisse passer 99 % : A = −10·log(0,99) ≈ 0,044 dB.",
          source: "TD 1 · TD 2 · TP 1"
        },
        {
          id: "db-absolu",
          nom: "Puissance absolue en dBm et dBW",
          formule: "P_{dBm} = 10·log([P // 1 mW])",
          variantes: ["P_{mW} = 10^{P_{dBm}/10}", "P_{dBW} = P_{dBm} − 30"],
          lettres: [["P", "une puissance (en mW pour les dBm, en W pour les dBW)"]],
          quand: "Une puissance est donnée ou demandée en dBm ou en dBW (puissance d'un laser, sensibilité d'un récepteur, puissance d'un émetteur).",
          retenir: "« dBm » = dB par rapport à 1 mW. 0 dBm = 1 mW, 10 dBm = 10 mW, −10 dBm = 0,1 mW, 30 dBm = 1 W. Et 1 W = 1 000 mW, donc dBW = dBm − 30.",
          exemple: "−7 dBm = −10 dBm + 3 dB = 0,1 mW × 2 = 0,2 mW (TP 1, sans calculatrice).",
          source: "TD 1 · TD 2 · TP 1 · TP 4"
        },
        {
          id: "db-tension",
          nom: "Rapport de tensions en dB (et dBµV)",
          formule: "A_{dB} = 20·log([U_{1} // U_{2}])",
          variantes: ["U_{dBµV} = 20·log([U // 1 µV])"],
          lettres: [["U_{1}, U_{2}", "deux tensions (efficaces)"]],
          quand: "On compare des tensions (niveau d'une antenne en µV, mesure à l'oscilloscope) et non des puissances.",
          retenir: "20 pour les tensions, car la puissance varie comme le carré de la tension (P = U²/R), et 10·log(U²) = 20·log(U).",
          exemple: "3 450 µV → 20·log(3 450) ≈ 70,8 dBµV (TD 2).",
          source: "TD 2 · TP 4"
        },
        {
          id: "db-chaine",
          nom: "Bilan de puissance d'une chaîne",
          formule: "P_{reçue} = P_{émise} + gains − pertes",
          lettres: [["P", "puissances en dBm (ou dBW)"], ["gains, pertes", "en dB"]],
          quand: "Dès qu'il y a une suite d'éléments (fibre, connecteurs, coupleurs, antennes, câbles…) entre l'émetteur et le récepteur.",
          retenir: "En dB, on additionne les gains et on soustrait les pertes, comme un compte en banque. Attention : on n'additionne jamais deux puissances en dBm entre elles.",
          exemple: "−3,36 dBm − 18 dB = −21,36 dBm à l'arrivée (TD 1).",
          source: "TD 1 · TD 2"
        },
        {
          id: "puissance-tension",
          nom: "Puissance et tension efficace",
          formule: "P = [U^{2} // R]",
          variantes: ["U = √{P·R}"],
          lettres: [["U", "tension efficace (V)"], ["R", "résistance ou impédance (Ω), souvent 50 Ω"], ["P", "puissance (W)"]],
          quand: "On passe d'une puissance (dBm, W) à une tension mesurée sur une charge, ou l'inverse.",
          retenir: "C'est P = U·I avec I = U/R. Pour retrouver U, on prend la racine.",
          exemple: "0 dBm = 1 mW sur 50 Ω : U = √(0,001 × 50) ≈ 0,224 V.",
          source: "TD 2 · TP 4"
        }
      ]
    },
    {
      id: "ondes",
      titre: "Ondes, vitesse, temps et distance",
      intro: "Lumière dans une fibre ou onde radio : ce sont des ondes électromagnétiques. Les mêmes formules servent partout.",
      formules: [
        {
          id: "lambda",
          nom: "Longueur d'onde",
          formule: "λ = [c // f]",
          variantes: ["λ_{m} = [300 // f_{MHz}]"],
          lettres: [["λ", "longueur d'onde (m)"], ["c", "vitesse de la lumière = 3·10⁸ m/s"], ["f", "fréquence (Hz)"]],
          quand: "On te donne une fréquence et on parle de taille d'antenne, de longueur d'onde, ou d'une formule qui contient λ.",
          retenir: "Astuce sans calculatrice : λ en mètres = 300 / f en MHz. 100 MHz → 3 m, 1 GHz → 30 cm, 10 GHz → 3 cm.",
          exemple: "5 GHz : λ = 3·10⁸ / 5·10⁹ = 6 cm (TP 4).",
          source: "Cours 1 et 2 · TD 2 · TP 4"
        },
        {
          id: "antenne-taille",
          nom: "Taille d'une antenne résonante",
          formule: "l_{dipôle} = [λ // 2]",
          variantes: ["l_{fouet} = [λ // 4]"],
          lettres: [["l", "longueur de l'antenne (m)"], ["λ", "longueur d'onde (m)"]],
          quand: "On demande la longueur d'un dipôle (antenne demi-onde) ou d'une antenne fouet.",
          retenir: "« Demi-onde » = λ/2 : le nom donne la formule. Le fouet est deux fois plus court : λ/4.",
          exemple: "TNT à 600 MHz : λ = 50 cm, dipôle = 25 cm (TD 2).",
          source: "Cours 2 · TD 2 · TP 4"
        },
        {
          id: "vitesse",
          nom: "Vitesse de la lumière dans un milieu",
          formule: "v = [c // n]",
          lettres: [["v", "vitesse dans le milieu (m/s)"], ["n", "indice du milieu (air = 1, verre ≈ 1,5)"]],
          quand: "Il y a un indice n dans l'énoncé (fibre, verre, réflectomètre).",
          retenir: "L'indice « freine » la lumière : on divise c par n. Dans une fibre, v ≈ 200 000 km/s.",
          exemple: "n = 1,4776 : v = 3·10⁸ / 1,4776 ≈ 2,03·10⁸ m/s (TP 1).",
          source: "Cours 1 · TP 1"
        },
        {
          id: "temps",
          nom: "Temps de parcours",
          formule: "t = [L // v] = [L·n // c]",
          lettres: [["t", "temps (s)"], ["L", "longueur parcourue (m)"], ["n", "indice de la fibre"]],
          quand: "On demande combien de temps met la lumière (ou un signal) pour parcourir une distance.",
          retenir: "C'est la formule de base « temps = distance / vitesse », avec v = c/n.",
          exemple: "20 km de fibre, n = 1,48 : t = 20 000 × 1,48 / 3·10⁸ ≈ 98,7 µs (TD 1).",
          source: "TD 1"
        },
        {
          id: "echo",
          nom: "Distance à partir d'un écho (réflectomètre)",
          formule: "d = [v·t // 2] = [c·t // 2n]",
          lettres: [["d", "distance de l'événement (m)"], ["t", "temps entre l'émission et le retour (s)"]],
          quand: "Le signal fait un aller-retour : réflectomètre (OTDR), écho, temps aller-retour mesuré.",
          retenir: "Dès qu'il y a un aller-retour, on divise par 2. C'est le piège classique.",
          exemple: "Écho reçu 10 µs après l'émission (n = 1,48) : d = 2,03·10⁸ × 10·10⁻⁶ / 2 ≈ 1 km.",
          source: "Cours 1 · TP 1"
        },
        {
          id: "resolution",
          nom: "Longueur d'une impulsion (résolution du réflectomètre)",
          formule: "L_{impulsion} = v·τ",
          lettres: [["τ", "durée de l'impulsion (s)"], ["v", "vitesse dans la fibre (m/s)"]],
          quand: "On donne la durée d'une impulsion et on demande sa longueur dans la fibre ou la résolution du réflectomètre.",
          retenir: "Encore « distance = vitesse × temps ». Deux défauts plus proches que cette longueur ne sont pas distingués.",
          exemple: "τ = 10 ns : 2,03·10⁸ × 10·10⁻⁹ ≈ 2 m (TP 1).",
          source: "TP 1"
        },
        {
          id: "descartes",
          nom: "Réfraction (loi de Descartes) et angle limite",
          formule: "n_{1}·sin i = n_{2}·sin r",
          variantes: ["sin θ_{lim} = [n_{2} // n_{1}]"],
          lettres: [["n_{1}, n_{2}", "indices des deux milieux"], ["i, r", "angles d'incidence et de réfraction"], ["θ_{lim}", "angle limite (si n₁ > n₂)"]],
          quand: "La lumière passe d'un milieu à un autre, ou on demande l'angle au-delà duquel elle est totalement réfléchie (guidage dans la fibre).",
          retenir: "« n sin » des deux côtés. Pour l'angle limite, on pose r = 90° (sin r = 1).",
          exemple: "Cœur 1,51 et gaine 1,49 : sin θ = 1,49 / 1,51 → θ ≈ 80,7°.",
          source: "Cours 1"
        }
      ]
    },
    {
      id: "fibre",
      titre: "Fibre optique : atténuation et bilan",
      intro: "Pour savoir si une liaison fibre fonctionne, on additionne toutes les pertes en dB et on compare au minimum que le récepteur sait capter.",
      formules: [
        {
          id: "attenuation-lineique",
          nom: "Atténuation d'une fibre",
          formule: "A = α·L",
          variantes: ["α = [ΔA // ΔL]"],
          lettres: [["A", "atténuation totale (dB)"], ["α", "atténuation linéique (dB/km)"], ["L", "longueur (km)"]],
          quand: "On donne des dB/km et une longueur, ou on demande la pente d'une trace de réflectomètre.",
          retenir: "Les dB s'ajoutent kilomètre après kilomètre. Sur une trace OTDR, α est la pente : dB perdus / km parcourus.",
          exemple: "La trace passe de −15 dB à 15 km à −20 dB à 30 km : α = 5 / 15 ≈ 0,33 dB/km (TD 1).",
          source: "Cours 1 · TD 1 · TP 1"
        },
        {
          id: "demi-puissance",
          nom: "Longueur qui divise la puissance par 2",
          formule: "L_{1/2} = [3 dB // α]",
          lettres: [["α", "atténuation linéique (dB/km)"]],
          quand: "On demande au bout de quelle longueur il ne reste que la moitié de la puissance.",
          retenir: "Moitié de la puissance = 3 dB. Il reste à savoir combien de km il faut pour perdre 3 dB.",
          exemple: "α = 0,3 dB/km : L = 3 / 0,3 = 10 km (TD 1).",
          source: "TD 1"
        },
        {
          id: "bilan-fibre",
          nom: "Bilan de liaison fibre",
          formule: "P_{r} = P_{e} − (A_{fibre} + A_{épissures} + A_{connecteurs} + marges)",
          variantes: ["La liaison marche si P_{r} ≥ sensibilité + marge"],
          lettres: [["P_{e}, P_{r}", "puissances émise et reçue (dBm)"], ["A", "chaque perte (dB)"]],
          quand: "On te donne une puissance d'émission, une sensibilité de récepteur et une liste de composants : on te demande si ça fonctionne.",
          retenir: "Méthode en 3 temps : (1) partir de P émise, (2) retirer toutes les pertes, (3) comparer à la sensibilité + marge. Pense à compter 2 connecteurs par jarretière.",
          exemple: "−3,36 dBm − 18 dB = −21,36 dBm, au-dessus des −25,3 dBm minimum : la liaison fonctionne (TD 1).",
          source: "TD 1"
        },
        {
          id: "coupleur",
          nom: "Atténuation d'un coupleur (splitter) 1 vers N",
          formule: "A = 10·log(N)",
          lettres: [["N", "nombre de sorties"], ["A", "atténuation théorique (dB)"]],
          quand: "Il y a un splitter (coupleur) 1/N dans la liaison.",
          retenir: "La puissance est partagée en N, donc chaque sortie reçoit P/N. Chaque division par 2 coûte 3 dB : 1/2 = 3, 1/4 = 6, 1/8 = 9, 1/16 = 12, 1/32 = 15, 1/64 = 18 dB. Un vrai coupleur perd environ 1 dB de plus.",
          exemple: "Splitter 1×32 : 10·log(32) ≈ 15 dB, mesuré ≈ 15,7 dB (TP 1).",
          source: "Cours 1 · TD 1 · TP 1"
        },
        {
          id: "pourcentage",
          nom: "Part de puissance qui passe",
          formule: "[P_{sortie} // P_{entrée}] = 10^{−A/10}",
          lettres: [["A", "atténuation de l'élément (dB)"]],
          quand: "On demande un pourcentage de puissance qui franchit un élément (connecteur, atténuateur, défaut).",
          retenir: "C'est la formule des dB « à l'envers », avec un signe moins puisque c'est une perte.",
          exemple: "Défaut de 2,5 dB : 10^(−0,25) ≈ 0,56, soit 56 % qui passe (TD 1).",
          source: "TD 1 · TP 1"
        },
        {
          id: "rayleigh",
          nom: "Diffusion de Rayleigh",
          formule: "diffusion ∝ [1 // λ^{4}]",
          variantes: ["[diffusion_{1} // diffusion_{2}] = ([λ_{2} // λ_{1}])^{4}"],
          lettres: [["λ", "longueur d'onde"]],
          quand: "On compare la diffusion de deux couleurs (ciel bleu) ou on explique pourquoi on transmet dans l'infrarouge.",
          retenir: "Petite λ = beaucoup diffusée. Le bleu (court) est diffusé, d'où le ciel bleu. Les grandes λ (infrarouge 1310 et 1550 nm) le sont peu, d'où leur choix pour les fibres.",
          exemple: "Bleu 450 nm et rouge 700 nm : (700 / 450)⁴ ≈ 5,9, le bleu est 6 fois plus diffusé (TD 1).",
          source: "Cours 1 · TD 1"
        }
      ]
    },
    {
      id: "gpon",
      titre: "GPON : trames et débits",
      intro: "Tout repose sur une trame de 125 µs : on compte ce qu'il y a dedans et combien il y en a par seconde.",
      formules: [
        {
          id: "gpon-trame",
          nom: "Taille d'une trame",
          formule: "N_{octets} = [D × T // 8]",
          lettres: [["D", "débit (bit/s)"], ["T", "durée de la trame (125 µs)"]],
          quand: "On demande combien d'octets (ou de bits) contient une trame.",
          retenir: "Bits = débit × durée, puis on divise par 8 pour avoir des octets.",
          exemple: "2,48832·10⁹ × 125·10⁻⁶ = 311 040 bits = 38 880 octets (TD 1).",
          source: "TD 1"
        },
        {
          id: "gpon-debit-min",
          nom: "Trames par seconde et plus petit débit",
          formule: "[1 // T] = 8 000 trames/s",
          variantes: ["D_{min} = 8 bits × 8 000 = 64 kbit/s"],
          lettres: [["T", "125 µs"]],
          quand: "On demande le plus petit débit qu'on peut allouer, ou combien de fois par seconde on peut changer l'allocation.",
          retenir: "1 octet par trame, 8 000 trames par seconde : 64 kbit/s, le débit d'un canal téléphonique. Le même 8 000 que la fréquence d'échantillonnage de la voix !",
          exemple: "L'allocation peut changer 8 000 fois par seconde (TD 1).",
          source: "TD 1 · TP 3"
        },
        {
          id: "adressage",
          nom: "Nombre de valeurs codables",
          formule: "valeurs = 2^{n}",
          lettres: [["n", "nombre de bits du champ"]],
          quand: "On demande si un champ (Slot Start, Port-ID, Alloc-ID…) est assez grand.",
          retenir: "Chaque bit double le nombre de valeurs. 12 bits = 4 096, 16 bits = 65 536.",
          exemple: "Slot Start sur 16 bits : 65 536 > 38 880 octets, c'est suffisant (TD 1).",
          source: "Cours 1 · TD 1"
        }
      ]
    },
    {
      id: "radio",
      titre: "Antennes et liaisons radio",
      intro: "Une antenne isotrope répartit la puissance sur une sphère. Toutes les autres formules en découlent.",
      formules: [
        {
          id: "p-iso",
          nom: "Puissance surfacique (antenne isotrope)",
          formule: "p_{iso} = [P_{E} // 4π·d^{2}]",
          lettres: [["p_{iso}", "puissance par m² (W/m²)"], ["P_{E}", "puissance émise (W)"], ["d", "distance (m)"]],
          quand: "On demande une puissance « par m² » (W/m²) à une certaine distance d'un émetteur.",
          retenir: "4π·d² est la surface d'une sphère de rayon d : la puissance s'étale sur toute la sphère.",
          exemple: "50 W à 5 km : 50 / (4π × 5 000²) ≈ 159 nW/m² (TD 2).",
          source: "Cours 2 · TD 2"
        },
        {
          id: "gain",
          nom: "Gain d'une antenne",
          formule: "p = g·p_{iso}",
          variantes: ["G_{dBi} = 10·log(g)"],
          lettres: [["g", "gain sans unité"], ["G", "gain en dBi (par rapport à l'isotrope)"]],
          quand: "L'antenne d'émission n'est pas isotrope : on donne son gain en dBi.",
          retenir: "Le gain dit « combien de fois plus » l'antenne envoie dans sa direction principale qu'une isotrope. 3 dBi = ×2. Isotrope = 0 dBi.",
          exemple: "Dipôle de 2,1 dBi : g = 10^0,21 ≈ 1,62 (TP 4).",
          source: "Cours 2 · TD 2 · TP 4"
        },
        {
          id: "surface-effective",
          nom: "Surface effective d'une antenne",
          formule: "S_{e} = [g·λ^{2} // 4π]",
          variantes: ["Parabole : S_{e} = r·S = r·[π·D^{2} // 4]"],
          lettres: [["S_{e}", "surface effective (m²)"], ["r", "rendement de la parabole"], ["D", "diamètre de la parabole (m)"]],
          quand: "On demande la surface « qui capte » de l'antenne de réception, ou la puissance qu'elle reçoit.",
          retenir: "Plus de gain = plus de surface. Pour une parabole, c'est simplement sa vraie surface multipliée par le rendement.",
          exemple: "Dipôle à 5 GHz : 1,62 × 0,06² / 4π ≈ 4,6 cm² (TP 4).",
          source: "Cours 2 · TD 2 · TP 4"
        },
        {
          id: "puissance-recue",
          nom: "Puissance captée par l'antenne",
          formule: "P_{R} = S_{e} × p",
          lettres: [["P_{R}", "puissance reçue (W)"], ["S_{e}", "surface effective (m²)"], ["p", "puissance surfacique (W/m²)"]],
          quand: "On connaît la puissance par m² et la surface effective de l'antenne de réception.",
          retenir: "Des W/m² multipliés par des m² donnent des W : les unités te donnent la formule.",
          exemple: "0,5 m² × 318 nW/m² = 159 nW (TD 2).",
          source: "Cours 2 · TD 2"
        },
        {
          id: "gain-parabole",
          nom: "Gain d'une parabole",
          formule: "g = r·([π·D // λ])^{2}",
          lettres: [["r", "rendement"], ["D", "diamètre (m)"], ["λ", "longueur d'onde (m)"]],
          quand: "On demande le gain (ou le diamètre minimal) d'une antenne parabolique.",
          retenir: "On l'obtient en égalant les deux surfaces effectives : g·λ²/4π = r·πD²/4. Grand diamètre ou haute fréquence = gros gain.",
          exemple: "D = 1 m, r = 0,3 à 10 GHz : g ≈ 3 290, soit 35,2 dBi (TD 2).",
          source: "TD 2"
        },
        {
          id: "a-iso",
          nom: "Affaiblissement en espace libre",
          formule: "A_{iso} = 20·log([4π·d // λ])",
          lettres: [["d", "distance entre les antennes (m)"], ["λ", "longueur d'onde (m)"]],
          quand: "Bilan d'une liaison radio : on demande l'atténuation due à la distance (faisceau hertzien, satellite).",
          retenir: "C'est un rapport de distances (d/λ) au carré, d'où le 20·log. Plus c'est loin ou plus la fréquence est haute, plus ça atténue.",
          exemple: "30 km à 10 GHz : 20·log(4π × 30 000 / 0,03) ≈ 142 dB (TD 2).",
          source: "Cours 2 · TD 2"
        },
        {
          id: "bilan-radio",
          nom: "Bilan de liaison radio",
          formule: "P_{R} = P_{E} + G_{E} + G_{R} − A_{iso} − A_{autres}",
          variantes: ["A = A_{iso} − G_{E} − G_{R}"],
          lettres: [["P", "en dBm ou dBW"], ["G", "gains des antennes (dBi)"], ["A_{autres}", "atmosphère, pluie, câbles… (dB)"]],
          quand: "On te demande si une liaison radio fonctionne, ou quel gain d'antenne il faut au minimum.",
          retenir: "Même logique que la fibre : les antennes ajoutent, la distance et la météo retirent. Pour trouver un gain minimal, on isole G dans l'équation.",
          exemple: "Satellite : G_R = −120 − 53 + 205,2 = 32,2 dBi (TD 2).",
          source: "Cours 2 · TD 2"
        },
        {
          id: "pire",
          nom: "PIRE (puissance isotrope rayonnée équivalente)",
          formule: "PIRE = P_{E} × g",
          variantes: ["PIRE_{dB} = P_{E,dB} + G_{dBi}"],
          lettres: [["P_{E}", "puissance envoyée à l'antenne"], ["g, G", "gain de l'antenne"]],
          quand: "On parle de PIRE, ou on te la donne et tu cherches la puissance de l'émetteur.",
          retenir: "C'est la puissance qu'il faudrait à une antenne isotrope pour faire pareil dans l'axe. Pour retrouver P : P = PIRE − G (en dB).",
          exemple: "2 W et 13 dBi : 33 dBm + 13 = 46 dBm ≈ 40 W (TD 2).",
          source: "TD 2"
        },
        {
          id: "attenuation-meteo",
          nom: "Atténuation de l'atmosphère et de la pluie",
          formule: "A = α_{dB/km} × d_{km}",
          lettres: [["α", "atténuation lue sur la courbe (dB/km)"], ["d", "distance (km)"]],
          quand: "On donne une courbe d'atténuation de l'air, de la vapeur d'eau ou d'un orage, et une distance.",
          retenir: "Même formule que la fibre : des dB/km fois des km. On additionne ensuite au bilan.",
          exemple: "Orage à 10 GHz, 2 dB/km sur 30 km : 60 dB (TD 2).",
          source: "TD 2"
        },
        {
          id: "courbure",
          nom: "Hauteur pour la courbure de la Terre",
          formule: "h ≈ [l^{2} // 8R]",
          lettres: [["l", "distance entre les antennes (m)"], ["R", "rayon fictif de la Terre = 8 500 km"]],
          quand: "Faisceau hertzien sur une longue distance : on demande la hauteur des pylônes.",
          retenir: "Attention au rayon : 8 500 km (et pas 6 400 km), car l'air courbe un peu les ondes. Mets tout en mètres.",
          exemple: "30 km : 30 000² / (8 × 8 500 000) ≈ 13 m (cours 2).",
          source: "Cours 2"
        }
      ]
    },
    {
      id: "tos",
      titre: "Adaptation d'antenne : TOS et ROS",
      intro: "Quand l'antenne n'a pas la même impédance que le câble (50 Ω), une partie de la puissance revient vers l'émetteur.",
      formules: [
        {
          id: "tos",
          nom: "TOS (taux d'ondes stationnaires)",
          formule: "TOS = [U_{réfléchie} // U_{incidente}] = [|Z_{A} − Z_{C}| // Z_{A} + Z_{C}]",
          lettres: [["Z_{A}", "impédance de l'antenne (Ω)"], ["Z_{C}", "impédance du câble (50 Ω)"]],
          quand: "On mesure les ondes incidente et réfléchie, ou on connaît l'impédance de l'antenne.",
          retenir: "TOS = 0 : tout est rayonné (adapté). TOS = 1 : tout revient (circuit ouvert). C'est un rapport de tensions, entre 0 et 1.",
          exemple: "Bouchon de 93 Ω : (93 − 50) / (93 + 50) ≈ 0,30 (TP 4).",
          source: "TP 4"
        },
        {
          id: "ros",
          nom: "ROS (rapport d'ondes stationnaires)",
          formule: "ROS = [V_{max} // V_{min}] = [1 + TOS // 1 − TOS]",
          variantes: ["TOS = [ROS − 1 // ROS + 1]", "ROS = [Z_{A} // Z_{C}] (si Z_{A} > Z_{C}), sinon [Z_{C} // Z_{A}]"],
          lettres: [["V_{max}, V_{min}", "tensions aux ventres et aux nœuds"]],
          quand: "On demande le ROS, ou l'impédance de l'antenne à partir d'une mesure.",
          retenir: "ROS = 1 : parfait. ROS infini : tout est réfléchi. Il est toujours supérieur ou égal à 1, car on divise le plus grand par le plus petit.",
          exemple: "ROS = 3 : Z_A = 50 × 3 = 150 Ω ou 50 / 3 ≈ 16,7 Ω (TP 4).",
          source: "TP 4"
        },
        {
          id: "p-reflechie",
          nom: "Puissance réfléchie",
          formule: "P_{réfléchie} = TOS^{2} × P_{incidente}",
          lettres: [["TOS", "rapport de tensions"]],
          quand: "On demande quelle part de la puissance revient vers l'émetteur (ou est rayonnée / dissipée).",
          retenir: "Le TOS est un rapport de tensions : pour avoir des puissances, on le met au carré. La part rayonnée vaut 1 − TOS².",
          exemple: "TOS = 0,3 : 0,09, soit 9 % réfléchis et 91 % absorbés (TP 4).",
          source: "TP 4"
        }
      ]
    },
    {
      id: "voix",
      titre: "Voix, téléphonie et réseaux mobiles",
      intro: "Les calculs de téléphonie sont surtout des comptes : combien d'échantillons, combien de paquets, combien de bits.",
      formules: [
        {
          id: "shannon",
          nom: "Fréquence d'échantillonnage (Shannon)",
          formule: "f_{e} > 2·f_{max}",
          lettres: [["f_{e}", "fréquence d'échantillonnage (Hz)"], ["f_{max}", "plus haute fréquence du signal (Hz)"]],
          quand: "On demande à quelle fréquence échantillonner un signal (la voix de 300 à 3 400 Hz).",
          retenir: "Il faut au moins 2 points par période de la fréquence la plus haute. Pour la voix : 2 × 3 400 = 6 800 Hz, on prend 8 000 Hz.",
          exemple: "G.711 : f_e = 8 000 Hz (TD 3).",
          source: "TD 3"
        },
        {
          id: "debit-codec",
          nom: "Débit d'un codec",
          formule: "D = n_{bits} × f_{e}",
          lettres: [["n_{bits}", "bits par échantillon"], ["f_{e}", "échantillons par seconde"]],
          quand: "On demande le débit d'un codec audio.",
          retenir: "Bits par échantillon × échantillons par seconde = bits par seconde. Les unités se simplifient.",
          exemple: "G.711 : 8 bits × 8 000 = 64 kbit/s (TD 3, TP 2).",
          source: "TD 3 · TP 2"
        },
        {
          id: "paquets",
          nom: "Paquets par seconde",
          formule: "N_{paquets/s} = [f_{e} // échantillons par paquet] = [1 // intervalle]",
          lettres: [["intervalle", "temps entre deux paquets (s)"]],
          quand: "On demande combien de paquets RTP partent par seconde, ou l'écart entre deux paquets.",
          retenir: "On regroupe les échantillons en paquets. 160 échantillons à 8 000/s : un paquet toutes les 20 ms.",
          exemple: "8 000 / 160 = 50 paquets/s, soit 1 toutes les 20 ms (TD 3, TP 2).",
          source: "TD 3 · TP 2"
        },
        {
          id: "debit-brut",
          nom: "Débit avec les en-têtes",
          formule: "D_{brut} = taille du paquet (octets) × 8 × N_{paquets/s}",
          lettres: [["taille", "données + tous les en-têtes (RTP, UDP, IP, Ethernet, GEM…)"]],
          quand: "On demande le débit réel sur le réseau, en-têtes compris.",
          retenir: "On additionne la taille de chaque en-tête et des données, on passe en bits (×8), puis on multiplie par le nombre de paquets par seconde.",
          exemple: "222 octets × 8 × 50 = 88,8 kbit/s sur GPON (TD 3) ; 214 octets × 8 × 50 = 85,6 kbit/s en TP 2.",
          source: "TD 3 · TP 2"
        },
        {
          id: "timing-advance",
          nom: "Distance avec le Timing Advance",
          formule: "4G : d ≈ TA × 78 m",
          variantes: ["2G : T_{aller-retour} ≈ TA × 3,7 µs, puis d = [c·T // 2]"],
          lettres: [["TA", "valeur du Timing Advance"], ["d", "distance mobile–relais"]],
          quand: "On donne un TA et on demande la distance entre le mobile et le relais.",
          retenir: "Le TA mesure un aller-retour : dans la formule générale on divise par 2. En 4G, chaque cran de TA vaut environ 78 m.",
          exemple: "TA = 5 en 4G : 5 × 78 = 390 m (TP 5).",
          source: "TD 3 · TP 5"
        },
        {
          id: "chips",
          nom: "Débit d'un canal 3G",
          formule: "D = [3,84 Mchip/s // N]",
          lettres: [["N", "longueur du code d'étalement (4 à 512 chips par bit)"]],
          quand: "On demande le débit d'un canal 3G (UMTS) avec un code d'étalement donné.",
          retenir: "Chaque bit est remplacé par N chips : plus le code est long, plus le débit baisse.",
          exemple: "N = 16 : 3,84 / 16 = 240 kbit/s.",
          source: "TP 5"
        },
        {
          id: "rxlevel",
          nom: "Rx Level (2G)",
          formule: "RxLevel = P_{dBm} + 110",
          lettres: [["P_{dBm}", "puissance reçue par le mobile"]],
          quand: "On lit un Rx Level et on veut la puissance reçue (ou l'inverse).",
          retenir: "−110 dBm est le seuil de sensibilité des mobiles : à ce niveau, RxLevel vaut 0.",
          exemple: "RxLevel = 30 : P = 30 − 110 = −80 dBm.",
          source: "TP 5"
        },
        {
          id: "digest",
          nom: "Authentification SIP (digest MD5)",
          formule: "clé = MD5(A_{1} : nonce : A_{2})",
          variantes: ["A_{1} = MD5(utilisateur : realm : mot de passe)", "A_{2} = MD5(méthode : URI)"],
          lettres: [["nonce", "nombre aléatoire envoyé par le serveur (dans le 401)"], ["méthode", "REGISTER ou INVITE"]],
          quand: "On demande comment le téléphone prouve qu'il connaît le mot de passe sans l'envoyer.",
          retenir: "A1 = « qui je suis », A2 = « ce que je demande », et le nonce rend chaque calcul unique.",
          exemple: "Le téléphone renvoie la clé dans le second REGISTER (ou le second INVITE) (TP 2).",
          source: "TP 2"
        }
      ]
    }
  ],

  /* Outil « Quelle formule ? » : ce qu'on cherche → selon ce qu'on a → formule */
  finder: [
    { cherche: "Une longueur d'onde ou une taille d'antenne", cas: [
      { si: "J'ai une fréquence", f: "lambda" },
      { si: "J'ai λ et je veux la longueur d'un dipôle ou d'un fouet", f: "antenne-taille" }
    ] },
    { cherche: "Une vitesse, un temps ou une distance", cas: [
      { si: "J'ai l'indice n de la fibre", f: "vitesse" },
      { si: "J'ai une longueur et je veux le temps de parcours", f: "temps" },
      { si: "J'ai le temps d'un aller-retour (écho, réflectomètre)", f: "echo" },
      { si: "J'ai la durée d'une impulsion", f: "resolution" },
      { si: "J'ai un Timing Advance", f: "timing-advance" },
      { si: "J'ai la distance entre deux pylônes et je veux leur hauteur", f: "courbure" }
    ] },
    { cherche: "Une puissance (W, mW, dBm, dBW)", cas: [
      { si: "Je dois convertir entre mW et dBm (ou dBW)", f: "db-absolu" },
      { si: "J'ai une suite de gains et de pertes en dB", f: "db-chaine" },
      { si: "J'ai la puissance émise et toutes les pertes d'une liaison fibre", f: "bilan-fibre" },
      { si: "J'ai la puissance émise, les gains d'antennes et la distance (radio)", f: "bilan-radio" },
      { si: "J'ai des W/m² et une surface effective", f: "puissance-recue" },
      { si: "J'ai une tension et une impédance", f: "puissance-tension" },
      { si: "J'ai une PIRE et un gain", f: "pire" },
      { si: "J'ai un Rx Level (2G)", f: "rxlevel" }
    ] },
    { cherche: "Une atténuation ou un gain en dB", cas: [
      { si: "J'ai deux puissances (ou un pourcentage)", f: "db-rapport" },
      { si: "J'ai deux tensions", f: "db-tension" },
      { si: "J'ai des dB/km et une longueur (fibre, air, pluie)", f: "attenuation-lineique" },
      { si: "J'ai une trace de réflectomètre", f: "attenuation-lineique" },
      { si: "J'ai un splitter 1/N", f: "coupleur" },
      { si: "J'ai une distance et une fréquence (radio)", f: "a-iso" },
      { si: "J'ai une courbe d'atténuation météo", f: "attenuation-meteo" },
      { si: "J'ai un gain sans unité et je le veux en dBi", f: "gain" }
    ] },
    { cherche: "Un pourcentage de puissance", cas: [
      { si: "J'ai une atténuation en dB", f: "pourcentage" },
      { si: "J'ai un TOS et je veux la part réfléchie", f: "p-reflechie" }
    ] },
    { cherche: "Une longueur de fibre", cas: [
      { si: "Je veux la longueur qui divise la puissance par 2", f: "demi-puissance" },
      { si: "J'ai une perte totale et des dB/km", f: "attenuation-lineique" }
    ] },
    { cherche: "Une grandeur d'antenne (gain, surface, W/m²)", cas: [
      { si: "Je veux une puissance par m² à une distance donnée", f: "p-iso" },
      { si: "L'antenne a un gain en dBi", f: "gain" },
      { si: "Je veux la surface effective", f: "surface-effective" },
      { si: "C'est une parabole (diamètre, rendement)", f: "gain-parabole" }
    ] },
    { cherche: "TOS, ROS ou impédance", cas: [
      { si: "J'ai les tensions incidente et réfléchie, ou l'impédance", f: "tos" },
      { si: "J'ai le TOS et je veux le ROS (ou l'impédance)", f: "ros" },
      { si: "Je veux la puissance réfléchie", f: "p-reflechie" }
    ] },
    { cherche: "Un débit ou un nombre de paquets", cas: [
      { si: "J'ai la bande d'un signal et je veux f_e", f: "shannon" },
      { si: "J'ai les bits par échantillon et f_e", f: "debit-codec" },
      { si: "J'ai le nombre d'échantillons par paquet", f: "paquets" },
      { si: "J'ai la taille des en-têtes", f: "debit-brut" },
      { si: "C'est la trame GPON (octets, débit minimal)", f: "gpon-trame" },
      { si: "Je cherche le plus petit débit GPON", f: "gpon-debit-min" },
      { si: "C'est un canal 3G avec un code d'étalement", f: "chips" }
    ] },
    { cherche: "Autre chose", cas: [
      { si: "Un angle de réfraction ou un angle limite", f: "descartes" },
      { si: "Comparer la diffusion de deux couleurs", f: "rayleigh" },
      { si: "Savoir si un champ de n bits suffit", f: "adressage" },
      { si: "Calculer la clé d'authentification SIP", f: "digest" }
    ] }
  ]
});
