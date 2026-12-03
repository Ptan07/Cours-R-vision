/* Document Cisco : livre blanc « IEEE 802.11ax: The Sixth Generation of Wi-Fi » (2018, mis à jour en 2020) */
RC.registerQuiz("wifi-avance", "cisco-wifi6", [
  /* ---------- L'idée générale ---------- */
  {
    question: "Quel est le nom commercial de la norme IEEE 802.11ax ?",
    correct: "Wi-Fi 6",
    wrong: ["Wi-Fi 5", "Wi-Fi 7", "Wi-Fi 4"],
    explanation: "802.11n = Wi-Fi 4, 802.11ac = Wi-Fi 5, 802.11ax = Wi-Fi 6 (et Wi-Fi 6E en 6 GHz), 802.11be = Wi-Fi 7."
  },
  {
    question: "Quel est l'objectif principal du Wi-Fi 6, selon Cisco ?",
    correct: "Être plus efficace quand beaucoup d'appareils partagent le réseau",
    wrong: ["Doubler la portée d'un point d'accès en extérieur", "Remplacer le chiffrement WPA2 par le WPA3", "Abandonner complètement la bande 2,4 GHz"],
    explanation: "Le 802.11ax vise les environnements denses : plus de clients par borne, une meilleure expérience et des performances plus prévisibles. C'est moins « plus vite » que « mieux partagé »."
  },
  {
    question: "Que signifie HE, l'autre nom du 802.11ax ?",
    correct: "High Efficiency",
    wrong: ["High Energy", "Hyper Extended", "High Encryption"],
    explanation: "HE (High Efficiency), ou HEW (High-Efficiency Wireless) : le nom résume l'objectif, l'efficacité dans les réseaux chargés."
  },
  {
    question: "À quel type de réseau le Wi-Fi 6 emprunte-t-il son fonctionnement plus prévisible ?",
    correct: "Aux réseaux mobiles licenciés (LTE)",
    wrong: ["À l'Ethernet filaire", "Au Bluetooth", "Aux réseaux satellites"],
    explanation: "Cisco résume : le 802.11ax combine la liberté et le haut débit du Wi-Fi gigabit avec la prévisibilité de la radio licenciée (LTE), où c'est la station de base qui planifie qui émet."
  },
  {
    question: "Quels sont les trois axes d'amélioration du Wi-Fi 6, selon Cisco ?",
    correct: "Modulation plus dense, accès planifié (OFDMA), signalisation robuste",
    wrong: ["Antennes plus grandes, nouvelle bande, chiffrement plus fort", "Canaux plus larges, plus de puissance, nouveau SSID", "Câbles plus courts, PoE plus fort, nouveaux switchs"],
    explanation: "1. 1024-QAM pour une pointe de débit. 2. Accès au canal planifié par la borne (OFDMA) pour réduire l'attente et la latence. 3. Signalisation plus robuste et plus efficace, qui fonctionne avec un signal plus faible."
  },
  {
    question: "Quels usages poussent à passer au Wi-Fi 6, selon Cisco ?",
    correct: "Vidéo 4K/8K, réalité virtuelle, IoT",
    wrong: ["Fax, Minitel et téléphonie analogique", "Uniquement la navigation web légère", "Seulement les imprimantes réseau"],
    explanation: "Vidéo 4K et 8K, réalité virtuelle, augmentée ou mixte, objets connectés, et délestage de la voix et de la vidéo du réseau mobile (y compris 5G) vers le Wi-Fi."
  },
  {
    question: "Selon Cisco, quels besoins la réalité virtuelle ou augmentée impose-t-elle ?",
    correct: "Plus de 1 Gbit/s et moins de 10 ms de latence",
    wrong: ["1 Mbit/s et moins d'une seconde de latence", "100 kbit/s et moins de 100 ms de latence", "10 Gbit/s et moins de 1 µs de latence"],
    explanation: "Ces besoins de débit élevé et de faible latence demandent un comportement plus déterministe que celui des générations Wi-Fi précédentes."
  },

  /* ---------- OFDMA et RU ---------- */
  {
    question: "Que signifie OFDMA ?",
    correct: "Orthogonal Frequency Division Multiple Access",
    wrong: ["Optical Fiber Data Multiplexing Access", "Orthogonal Frame Detection Multiple Antennas", "Open Frequency Dynamic Mode Allocation"],
    explanation: "L'OFDM découpe le canal en sous-porteuses. L'OFDMA (Multiple Access) permet en plus de répartir ces sous-porteuses entre plusieurs utilisateurs en même temps."
  },
  {
    question: "Quel est le principe de l'OFDMA dans le Wi-Fi 6 ?",
    correct: "Partager le canal entre plusieurs clients en même temps",
    wrong: ["Donner tout le canal à un seul client à chaque fois", "Augmenter la puissance pour couvrir plus loin", "Changer de canal à chaque trame contre le brouillage"],
    explanation: "Le canal est découpé en groupes de sous-porteuses (RU), attribués à différents clients dans une même transmission, en descendant comme en montant."
  },
  {
    question: "Comment s'appellent les groupes de sous-porteuses attribués aux clients en OFDMA ?",
    correct: "Des RU (Resource Units)",
    wrong: ["Des TID (Traffic Identifiers)", "Des SS (Spatial Streams)", "Des GI (Guard Intervals)"],
    explanation: "La borne choisit le nombre de clients et la taille des RU, et l'annonce dans le préambule de la trame."
  },
  {
    question: "Quelle est la plus petite RU en 802.11ax ?",
    correct: "26 sous-porteuses, environ 2 MHz",
    wrong: ["52 sous-porteuses, environ 20 MHz", "242 sous-porteuses, environ 1 MHz", "996 sous-porteuses, environ 2 MHz"],
    explanation: "La plus petite RU fait 26 sous-porteuses (environ 2 MHz). La plus grande fait 2 × 996 sous-porteuses (160 MHz)."
  },
  {
    question: "Quelle est la plus grande RU en 802.11ax ?",
    correct: "2 × 996 sous-porteuses (160 MHz)",
    wrong: ["242 sous-porteuses (20 MHz)", "484 sous-porteuses (40 MHz)", "996 sous-porteuses (80 MHz)"],
    explanation: "Une RU de 2 × 996 sous-porteuses occupe tout un canal de 160 MHz : c'est le cas où un seul client prend tout le canal."
  },
  {
    question: "Comment le 802.11ac partageait-il le canal en fréquence ?",
    correct: "Tout le canal allait à un seul utilisateur par transmission",
    wrong: ["Il utilisait déjà l'OFDMA dans les deux sens", "Il découpait le canal en RU de 26 sous-porteuses", "Il réservait un canal différent à chaque client"],
    explanation: "En 802.11ac, chaque transmission (PPDU) donne tout le canal à un utilisateur (sauf MU-MIMO descendant). La dimension fréquence est la grande nouveauté du 802.11ax."
  },
  {
    question: "À quoi l'OFDMA du Wi-Fi 6 ressemble-t-il dans les réseaux mobiles ?",
    correct: "Aux blocs de ressources de la 4G (LTE)",
    wrong: ["Aux balises (beacons) du Wi-Fi classique", "Aux VLAN de la norme 802.1Q", "Aux codes PIN du WPS"],
    explanation: "Comme en LTE, la borne attribue des blocs de ressources à chaque client. Cisco compare aussi cette finesse de qualité de service au « slicing » de la 5G."
  },
  {
    question: "Quels sont les effets de l'accès planifié par la borne (OFDMA) ?",
    correct: "Moins de collisions, moins de latence et moins de gigue",
    wrong: ["Plus de portée et moins de consommation de la borne", "Un chiffrement plus fort des données", "Un SSID visible de plus loin"],
    explanation: "La borne décide qui émet et quand, au lieu de laisser tout le monde se disputer le canal. Les clients attendent moins et les délais deviennent plus réguliers."
  },
  {
    question: "Sur quelles dimensions le 802.11ax partage-t-il le canal entre les clients ?",
    correct: "Le temps, l'espace (MU-MIMO) et la fréquence (OFDMA)",
    wrong: ["Uniquement le temps, comme le 802.11ac", "Uniquement la fréquence, avec l'OFDMA", "Le temps et la polarisation des antennes"],
    explanation: "802.11ac : temps (contention EDCA) et espace (MU-MIMO descendant). 802.11ax garde les deux et ajoute la fréquence (OFDMA)."
  },
  {
    question: "Quel mécanisme d'accès au canal le Wi-Fi 6 garde-t-il pour rester compatible ?",
    correct: "EDCA / CSMA, l'accès par contention classique",
    wrong: ["Le TDMA strict, comme en GSM", "Le passage de jeton (token ring)", "L'interrogation des clients par le contrôleur"],
    explanation: "L'accès par OFDMA est totalement compatible avec EDCA/CSMA. Le 802.11ax ajoute un EDCA multi-utilisateurs (MU-EDCA) qui permet à la borne de régler les priorités, même pour les clients 802.11ac."
  },

  /* ---------- MU-MIMO et trigger frames ---------- */
  {
    question: "Combien de flux spatiaux un point d'accès 802.11ax peut-il gérer au maximum ?",
    correct: "8",
    wrong: ["4", "2", "16"],
    explanation: "Jusqu'à 8 flux spatiaux, deux fois le maximum courant du 802.11ac de l'époque (4). Chaque client peut recevoir de 1 à 8 flux en MU-MIMO."
  },
  {
    question: "Quelle nouveauté le Wi-Fi 6 apporte-t-il en multi-utilisateurs par rapport au 802.11ac ?",
    correct: "Le MU-MIMO et l'OFDMA en sens montant, planifiés par la borne",
    wrong: ["Le MU-MIMO descendant, qui n'existait pas avant", "La suppression du MIMO, remplacé par l'OFDMA", "Un seul flux spatial par client et par trame"],
    explanation: "Le 802.11ac Wave 2 faisait déjà du MU-MIMO descendant. Le 802.11ax ajoute le multi-utilisateurs en montant (MU-MIMO et OFDMA), déclenché par la borne."
  },
  {
    question: "Comment la borne lance-t-elle une transmission montante multi-utilisateurs ?",
    correct: "Elle envoie une trame de déclenchement (trigger frame)",
    wrong: ["Elle envoie une balise toutes les 102,4 ms", "Elle attend qu'un client gagne la contention", "Elle envoie un paquet RADIUS Access-Challenge"],
    explanation: "La borne choisit les clients et leurs RU, envoie un « HE Trigger », les clients émettent ensemble, puis la borne acquitte tout le monde avec un M-BA."
  },
  {
    question: "Dans un échange montant OFDMA, que fait la borne après avoir reçu les données des clients ?",
    correct: "Elle acquitte tout le monde d'un coup (M-BA)",
    wrong: ["Elle renvoie une trigger frame à chacun", "Elle coupe la connexion des clients", "Elle envoie un EAP-Success à chacun"],
    explanation: "Le M-BA (Multi-STA Block Ack) acquitte plusieurs clients à la fois. En descendant, la borne envoie les données puis demande les acquittements (MU-BAR) et les clients répondent."
  },
  {
    question: "Quel gain le Wi-Fi 6 apporte-t-il en sens MONTANT (4 clients, paquets de 1 500 octets) ?",
    correct: "Débit multiplié par environ 2,2",
    wrong: ["Environ +10 %", "Aucun gain mesurable", "Débit divisé par deux"],
    explanation: "Résultat de Cisco : environ ×2,2 en montant (+120 %), contre environ +10 % en descendant. Le montant gagne le plus, car en 802.11ac chaque client devait gagner seul la contention."
  },
  {
    question: "Quel gain le Wi-Fi 6 apporte-t-il en sens DESCENDANT (4 clients, paquets de 1 500 octets) ?",
    correct: "Environ +10 %",
    wrong: ["Débit multiplié par 2,2", "Débit multiplié par 8", "Environ -50 %"],
    explanation: "En descendant, la borne contrôlait déjà ses émissions en 802.11ac : le gain est plus modeste (environ +10 %). Le gros gain est en montant (environ ×2,2)."
  },
  {
    question: "Pourquoi le gain de l'OFDMA est-il encore plus grand avec de petits paquets (voix, ACK TCP) ?",
    correct: "Plusieurs petits envois partagent une même transmission",
    wrong: ["Les petits paquets passent en 1024-QAM", "Les petits paquets n'ont pas besoin d'acquittement", "Les petits paquets passent par la bande 6 GHz"],
    explanation: "Pour un petit paquet, l'attente du canal et le préambule coûtent plus que les données. En regroupant plusieurs clients dans une seule transmission, on paie ce coût une seule fois."
  },
  {
    question: "Que permet le MU-RTS en 802.11ax ?",
    correct: "Réserver le canal pour plusieurs clients en même temps",
    wrong: ["Rejeter les clients qui n'ont pas de couleur BSS", "Chiffrer les trames RTS et CTS", "Réveiller les clients en veille TWT"],
    explanation: "Le RTS/CTS multi-utilisateurs (MU-RTS, avec des CTS simultanés) protège la transmission de plusieurs clients à la fois."
  },
  {
    question: "Combien d'antennes ont la plupart des téléphones et ordinateurs portables, selon Cisco ?",
    correct: "1 ou 2",
    wrong: ["8", "4 à 6", "Aucune : ils utilisent celles de la borne"],
    explanation: "Le nombre de flux spatiaux d'un client est limité par ses antennes, espacées d'au moins un tiers de longueur d'onde. D'où l'intérêt du multi-utilisateurs : servir plusieurs petits clients en même temps."
  },

  /* ---------- 1024-QAM ---------- */
  {
    question: "Combien de bits un symbole transporte-t-il en 1024-QAM ?",
    correct: "10 bits",
    wrong: ["8 bits", "6 bits", "12 bits"],
    explanation: "2¹⁰ = 1024 états possibles, donc 10 bits par symbole. En 256-QAM (802.11ac) : 2⁸ = 256, donc 8 bits."
  },
  {
    question: "Quel gain de débit brut le 1024-QAM apporte-t-il par rapport au 256-QAM ?",
    correct: "+25 %",
    wrong: ["+50 %", "+100 %", "+10 %"],
    explanation: "10 bits au lieu de 8 : 10 / 8 = 1,25, soit +25 %. Sans spectre ni antennes en plus."
  },
  {
    question: "Quel est le prix à payer du 1024-QAM ?",
    correct: "Environ 6 dB de SNR en plus",
    wrong: ["Un canal deux fois plus large", "Deux fois plus d'antennes sur la borne", "Il ne fonctionne qu'en 2,4 GHz"],
    explanation: "Les points de la constellation sont 50 % plus serrés, il faut donc environ 6 dB de rapport signal/bruit en plus. La zone où on l'atteint est plus petite qu'en 256-QAM."
  },
  {
    question: "Pourquoi le 1024-QAM demande-t-il un meilleur rapport signal/bruit ?",
    correct: "Ses points de constellation sont plus serrés",
    wrong: ["Il utilise des sous-porteuses plus larges", "Il émet avec moins de puissance", "Il n'utilise plus de codage correcteur"],
    explanation: "Plus les points sont proches, plus un peu de bruit suffit à confondre deux symboles. Pour les distinguer, il faut un signal plus propre."
  },
  {
    question: "Quels nouveaux MCS le 802.11ax ajoute-t-il pour le 1024-QAM ?",
    correct: "MCS 10 et 11",
    wrong: ["MCS 8 et 9", "MCS 0 et 1", "MCS 12 et 13"],
    explanation: "MCS 10 = 1024-QAM avec un codage 3/4, MCS 11 = 1024-QAM avec un codage 5/6. MCS 8 et 9 correspondent au 256-QAM du 802.11ac."
  },
  {
    question: "Avec du 1024-QAM et un codage 5/6, combien de bits utiles transporte chaque sous-porteuse ?",
    correct: "Environ 8,33 bits",
    wrong: ["10 bits", "Environ 6,67 bits", "5 bits"],
    explanation: "5/6 × 10 = 8,33 bits utiles (le reste sert à la correction d'erreurs). En 802.11ac : 5/6 × 8 = 6,67 bits."
  },
  {
    question: "Le résumé de Cisco annonce une pointe de débit de « plus de 35 % ». D'où vient ce chiffre ?",
    correct: "Du 1024-QAM (+25 %) et de symboles plus efficaces (+10 %)",
    wrong: ["Uniquement du passage de 4 à 8 flux spatiaux", "Du passage d'un canal de 80 MHz à 160 MHz", "De la suppression du chiffrement des trames"],
    explanation: "1,25 × 1,10 ≈ 1,37, soit plus de 35 %. Le 1024-QAM seul donne +25 % ; des symboles plus longs et des sous-porteuses plus serrées ajoutent environ 10 %."
  },

  /* ---------- Symboles et intervalles de garde ---------- */
  {
    question: "Quelle est la durée d'un symbole OFDM en 802.11ax ?",
    correct: "12,8 µs",
    wrong: ["3,2 µs", "0,8 µs", "125 µs"],
    explanation: "Quatre fois plus long qu'en 802.11ac (3,2 µs). Attention à ne pas confondre avec les 125 µs de la trame GPON."
  },
  {
    question: "Quelle était la durée d'un symbole OFDM en 802.11ac ?",
    correct: "3,2 µs",
    wrong: ["12,8 µs", "0,4 µs", "1 ms"],
    explanation: "802.11ac : symbole de 3,2 µs avec un intervalle de garde de 0,4 ou 0,8 µs. 802.11ax : symbole de 12,8 µs avec 0,8, 1,6 ou 3,2 µs."
  },
  {
    question: "Quels intervalles de garde (GI) le 802.11ax propose-t-il ?",
    correct: "0,8 µs, 1,6 µs ou 3,2 µs",
    wrong: ["0,4 µs ou 0,8 µs seulement", "12,8 µs uniquement", "1 ms, 2 ms ou 4 ms"],
    explanation: "Le 802.11ac proposait 0,4 ou 0,8 µs. Le 802.11ax permet des intervalles plus longs, utiles en extérieur."
  },
  {
    question: "À quoi sert l'intervalle de garde entre deux symboles ?",
    correct: "À absorber les échos (multitrajets)",
    wrong: ["À chiffrer chaque symbole OFDM", "À laisser la borne changer de canal", "À synchroniser l'heure des clients"],
    explanation: "Le signal arrive par plusieurs chemins (réflexions). Les échos du symbole précédent arrivent en retard : l'intervalle de garde leur laisse le temps de s'éteindre avant le symbole suivant."
  },
  {
    question: "Pourquoi un intervalle de garde de 3,2 µs est-il utile en extérieur ?",
    correct: "Les échos y arrivent avec beaucoup plus de retard",
    wrong: ["Les antennes extérieures émettent plus lentement", "Le soleil perturbe les symboles courts", "Les clients extérieurs sont tous en 2,4 GHz"],
    explanation: "En intérieur, l'étalement des échos est d'environ 300 ns. En extérieur, 1 km de différence de trajet donne environ 3,2 µs de retard (la lumière parcourt environ 300 m par µs)."
  },
  {
    question: "Quel gain Cisco annonce-t-il en extérieur grâce aux intervalles de garde plus longs ?",
    correct: "Jusqu'à 2 fois plus de débit",
    wrong: ["Jusqu'à 10 fois plus de débit", "Aucun gain mesurable", "Une portée réduite de 25 %"],
    explanation: "Avec des échos mieux absorbés, le lien extérieur fait moins d'erreurs : jusqu'à deux fois plus de débit qu'en 802.11ac."
  },
  {
    question: "Pourquoi des symboles plus longs améliorent-ils l'efficacité ?",
    correct: "L'intervalle de garde pèse moins par rapport au temps utile",
    wrong: ["Ils transportent plus de bits par sous-porteuse", "Ils réduisent le nombre de clients connectés", "Ils évitent de devoir chiffrer les données"],
    explanation: "802.11ac : 3,2 / (3,2 + 0,4) = 88,9 % du temps est utile. 802.11ax : 12,8 / (12,8 + 0,8) = 94 %. Le « temps perdu » en garde compte moins."
  },
  {
    question: "Combien de sous-porteuses de données compte un canal de 80 MHz en 802.11ax ?",
    correct: "980",
    wrong: ["234", "256", "64"],
    explanation: "802.11ac : 234 sous-porteuses de données sur 80 MHz. 802.11ax : 980, car les symboles 4 fois plus longs permettent des sous-porteuses 4 fois plus serrées."
  },

  /* ---------- BSS Coloring ---------- */
  {
    question: "À quoi sert le BSS Coloring ?",
    correct: "À distinguer son réseau des réseaux voisins sur le même canal",
    wrong: ["À chiffrer les trames de gestion du réseau", "À afficher le Wi-Fi en couleur sur le téléphone", "À attribuer un VLAN différent à chaque client"],
    explanation: "Chaque BSS (une borne et ses clients) reçoit une « couleur ». Un appareil sait alors si un signal vient de son réseau ou d'un réseau voisin (OBSS)."
  },
  {
    question: "Sur combien de bits la couleur BSS est-elle codée ?",
    correct: "6 bits",
    wrong: ["1 bit", "12 bits", "32 bits"],
    explanation: "6 bits, soit jusqu'à 63 couleurs utilisables. Les stations apprennent la couleur de leur BSS à l'association."
  },
  {
    question: "Où la couleur BSS est-elle placée ?",
    correct: "Dans le préambule de la trame (champ SIG)",
    wrong: ["Dans l'adresse IP du client", "Dans le nom du réseau (SSID)", "Dans le certificat du serveur RADIUS"],
    explanation: "Elle est dans le préambule, lu dès le début de la réception : l'appareil sait très vite si le signal le concerne."
  },
  {
    question: "Face à un signal d'une AUTRE couleur, que fait un appareil Wi-Fi 6 ?",
    correct: "Il applique un seuil plus haut et émet plus souvent",
    wrong: ["Il attend toujours, quel que soit le niveau reçu", "Il change automatiquement de canal", "Il se déconnecte de son réseau"],
    explanation: "Pour un réseau voisin (OBSS), il ne s'arrête qu'au-delà d'un seuil de réception plus élevé : un voisin lointain n'empêche plus d'émettre. Il y a donc plus d'émissions simultanées."
  },
  {
    question: "Face à un signal de la MÊME couleur, que fait un appareil Wi-Fi 6 ?",
    correct: "Il attend dès un faible niveau reçu",
    wrong: ["Il l'ignore et émet en même temps", "Il passe en modulation 1024-QAM", "Il remet sa couleur à zéro"],
    explanation: "Un signal de son propre réseau, même faible, l'oblige à attendre (seuil bas), comme avant. Seuls les voisins sont traités avec un seuil plus haut."
  },
  {
    question: "Que signifie OBSS ?",
    correct: "Overlapping BSS : un réseau voisin qui chevauche le sien",
    wrong: ["Open BSS : un réseau Wi-Fi sans aucun chiffrement", "Optical BSS : un réseau qui passe par la fibre", "Outdoor BSS : un réseau installé en extérieur"],
    explanation: "Tout BSS autre que le sien sur le même canal est un OBSS. L'OBSS-PD (Packet Detection) permet d'ignorer ses trames en ajustant les seuils CCA et la puissance."
  },
  {
    question: "Quel est le revers du BSS Coloring avec OBSS-PD ?",
    correct: "Moins d'équité, et ça marche surtout dans un réseau géré",
    wrong: ["Il double la consommation électrique des clients", "Il interdit l'usage de la bande 2,4 GHz", "Il supprime le chiffrement de toutes les trames"],
    explanation: "On échange un peu d'équité contre plus de capacité par borne. Ça marche bien dans un réseau géré (avec un RRM qui connaît les couleurs), moins dans un environnement non maîtrisé."
  },

  /* ---------- Target Wake Time ---------- */
  {
    question: "Que permet le Target Wake Time (TWT) ?",
    correct: "Planifier le réveil des appareils pour économiser la batterie",
    wrong: ["Programmer l'heure de redémarrage de la borne", "Synchroniser l'horloge de tous les clients", "Allonger la durée des symboles OFDM"],
    explanation: "L'appareil et la borne conviennent d'heures de réveil. Entre deux, l'appareil dort radio coupée."
  },
  {
    question: "Sur quoi reposaient les anciens modes d'économie d'énergie (U-APSD, WMM-PS) ?",
    correct: "Sur les balises, envoyées environ toutes les 102,4 ms",
    wrong: ["Sur les trames de déclenchement de l'OFDMA", "Sur la couleur BSS annoncée dans le préambule", "Sur les paquets RADIUS envoyés par le serveur"],
    explanation: "Avant, le réveil était lié aux balises (beacons et leur carte TIM). Le TWT découple le réveil des balises : on peut fixer n'importe quel moment futur."
  },
  {
    question: "Quels appareils profitent le plus du TWT ?",
    correct: "Les objets connectés sur batterie",
    wrong: ["Les points d'accès alimentés en PoE", "Les serveurs RADIUS du réseau", "Les switchs du cœur de réseau"],
    explanation: "Un capteur qui envoie une mesure de temps en temps peut dormir longtemps entre deux réveils planifiés : sa batterie dure beaucoup plus."
  },
  {
    question: "En plus d'économiser l'énergie, que permet le TWT ?",
    correct: "Réduire la contention en planifiant les émissions",
    wrong: ["Chiffrer toutes les données en AES-256", "Augmenter la portée de la borne de 8 dB", "Changer automatiquement la couleur BSS"],
    explanation: "Si chaque appareil a son créneau, ils ne se disputent plus tous le canal au même moment."
  },

  /* ---------- Portée et bandes ---------- */
  {
    question: "Quel gain de bilan de liaison le Wi-Fi 6 offre-t-il avec les plus petites RU ?",
    correct: "Jusqu'à 8 dB",
    wrong: ["Jusqu'à 3 dB", "Jusqu'à 25 dB", "Aucun gain"],
    explanation: "Un client lointain peut émettre sur une RU de 2 MHz au lieu de 20 MHz : jusqu'à 8 dB de marge en plus, donc une couverture plus grande pour les clients à faible débit."
  },
  {
    question: "Pourquoi une RU de 2 MHz améliore-t-elle la portée par rapport à un canal de 20 MHz ?",
    correct: "Une bande plus étroite capte moins de bruit",
    wrong: ["Une bande étroite émet plus de puissance totale", "Une bande étroite n'a pas besoin de préambule", "Une bande étroite utilise toujours le 1024-QAM"],
    explanation: "La puissance du bruit reçu est proportionnelle à la largeur de bande. Réduire la bande réduit le bruit, donc améliore le rapport signal/bruit (environ 8 dB selon Cisco)."
  },
  {
    question: "Contrairement au 802.11ac, sur quelles bandes le 802.11ax fonctionne-t-il ?",
    correct: "2,4 GHz et 5 GHz",
    wrong: ["5 GHz uniquement", "2,4 GHz uniquement", "60 GHz uniquement"],
    explanation: "Le 802.11ac ne fonctionnait qu'en 5 GHz. Le 802.11ax est bi-bande : les clients 2,4 GHz en profitent aussi, et la portée augmente. (Le Wi-Fi 6E ajoute ensuite le 6 GHz.)"
  },

  /* ---------- Débits ---------- */
  {
    question: "Quel est le débit physique d'un flux spatial en 802.11ax sur 80 MHz ?",
    correct: "600 Mbit/s",
    wrong: ["390 Mbit/s", "1 200 Mbit/s", "150 Mbit/s"],
    explanation: "Tableau de Cisco : 600 Mbit/s par flux sur 80 MHz en 802.11ax, contre 390 Mbit/s en 802.11ac. 1 200 Mbit/s, c'est sur 160 MHz."
  },
  {
    question: "Quel est le débit physique d'un flux spatial en 802.11ac sur 80 MHz, selon Cisco ?",
    correct: "390 Mbit/s",
    wrong: ["600 Mbit/s", "780 Mbit/s", "54 Mbit/s"],
    explanation: "234 sous-porteuses × 6,67 bits / 4 µs = 390 Mbit/s. 780 Mbit/s, c'est sur 160 MHz ; 54 Mbit/s, c'est le 802.11a/g."
  },
  {
    question: "Quel débit physique maximal Cisco annonce-t-il pour un point d'accès 802.11ax à 8 flux sur 80 MHz ?",
    correct: "4,8 Gbit/s",
    wrong: ["1,56 Gbit/s", "9,6 Gbit/s", "600 Mbit/s"],
    explanation: "600 Mbit/s × 8 flux = 4 800 Mbit/s. On obtient aussi 4,8 Gbit/s avec 4 flux sur 160 MHz."
  },
  {
    question: "Quel débit physique pour 4 flux spatiaux en 802.11ax sur 80 MHz ?",
    correct: "2,4 Gbit/s",
    wrong: ["1,56 Gbit/s", "4,8 Gbit/s", "600 Mbit/s"],
    explanation: "600 Mbit/s × 4 = 2 400 Mbit/s. En 802.11ac, 4 flux sur 80 MHz donnent 390 × 4 = 1 560 Mbit/s."
  },
  {
    question: "Quel débit physique pour 4 flux spatiaux en 802.11ac sur 80 MHz ?",
    correct: "1,56 Gbit/s",
    wrong: ["2,4 Gbit/s", "3,12 Gbit/s", "390 Mbit/s"],
    explanation: "390 Mbit/s × 4 = 1 560 Mbit/s. (3,12 Gbit/s, c'est 4 flux sur 160 MHz en 802.11ac.)"
  },
  {
    question: "En 802.11ax, si l'on passe de 80 MHz à 160 MHz, que devient le débit d'un flux ?",
    correct: "Il double : 1 200 Mbit/s",
    wrong: ["Il reste à 600 Mbit/s", "Il est multiplié par 4 : 2 400 Mbit/s", "Il baisse à cause du bruit"],
    explanation: "Deux fois plus de bande = deux fois plus de sous-porteuses (2 × 980) = deux fois plus de débit."
  },
  {
    question: "Par combien le débit d'un flux est-il multiplié entre le Wi-Fi 5 et le Wi-Fi 6 (80 MHz, chiffres Cisco) ?",
    correct: "Environ ×1,5 (390 → 600 Mbit/s)",
    wrong: ["Environ ×2,2 (390 → 858 Mbit/s)", "Environ ×4 (390 → 1 560 Mbit/s)", "Environ ×1,1 (390 → 430 Mbit/s)"],
    explanation: "600 / 390 ≈ 1,54. Ça vient du 1024-QAM (+25 %) et de symboles plus efficaces. Attention : ×2,2, c'est le gain en sens montant avec l'OFDMA, pas le débit physique."
  },
  {
    question: "Quel calcul permet de retrouver les 600 Mbit/s d'un flux 802.11ax sur 80 MHz ?",
    correct: "980 sous-porteuses × 8,33 bits / 13,6 µs",
    wrong: ["234 sous-porteuses × 6,67 bits / 4 µs", "980 sous-porteuses × 10 bits / 12,8 µs", "26 sous-porteuses × 8,33 bits / 13,6 µs"],
    explanation: "Débit = sous-porteuses × bits utiles / durée du symbole avec sa garde (12,8 + 0,8 = 13,6 µs). 980 × 8,33 / 13,6 µs ≈ 600 Mbit/s. Le calcul avec 234 et 4 µs donne les 390 Mbit/s du 802.11ac."
  },

  /* ---------- Compatibilité et date du document ---------- */
  {
    question: "Un appareil 802.11ax doit-il rester compatible avec les anciens modes ?",
    correct: "Oui : il doit gérer les modes 802.11a/g/n/ac obligatoires",
    wrong: ["Non : il ne parle qu'en 802.11ax", "Oui, mais seulement avec le 802.11b", "Non : les anciens clients passent par un pont"],
    explanation: "Les anciens clients continuent de fonctionner. Ils décodent même la plupart des trames de gestion (balises, probes), et les outils de supervision continuent de marcher."
  },
  {
    question: "Pourquoi les anciens appareils détectent-ils encore les trames 802.11ax ?",
    correct: "Le préambule 802.11ax prolonge celui du 802.11a/g",
    wrong: ["Les trames 802.11ax sont envoyées deux fois", "Le 802.11ax garde des symboles de 3,2 µs", "Les anciens clients sont mis à jour tout seuls"],
    explanation: "Le préambule HE (HE-SIG-A/B) étend l'ancien préambule : les mécanismes d'écoute du canal (CCA) des anciens appareils fonctionnent toujours."
  },
  {
    question: "Que conseillait Cisco dans son livre blanc (2018-2020) pour une nouvelle installation ?",
    correct: "Installer du 802.11ac Wave 2 en attendant le 802.11ax",
    wrong: ["Attendre le Wi-Fi 7 avant d'acheter quoi que ce soit", "Rester en 802.11n, jugé plus stable", "Passer tout le réseau en filaire"],
    explanation: "Conseil daté : à l'époque, le 802.11ax n'était pas encore ratifié. Depuis, il est finalisé et certifié, et le Wi-Fi 6E (6 GHz) puis le Wi-Fi 7 (802.11be) sont arrivés."
  },
  {
    question: "Quel débit par client Cisco annonçait-il pour le 802.11ax, contre 290 à 1 300 Mbit/s en 802.11ac ?",
    correct: "De 600 à 1 800 Mbit/s par client",
    wrong: ["De 54 à 300 Mbit/s par client", "De 10 à 20 Gbit/s par client", "Exactement 1 Gbit/s par client"],
    explanation: "Avec le 1024-QAM et jusqu'à 8 flux, Cisco annonçait de 600 à 1 800 Mbit/s par client (sur 80 MHz), contre 290 à 1 300 Mbit/s en 802.11ac avec MU-MIMO et beamforming."
  }
]);
