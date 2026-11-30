# Révision cours

Site de révision avec des **QCM sur les cours, les TD et les TP**, matière par matière, plus un **examen blanc** qui mélange tout.

- **Site en ligne :** https://ptan07.github.io/Cours-R-vision/
- **Dépôt GitHub :** https://github.com/Ptan07/Cours-R-vision

## Contenu actuel

**Réseaux d'accès (R&T, semestre 3)**, 330 questions et une fiche des formules :

| Type | QCM |
|---|---|
| Cours | Cours 1 · Fibre optique, boucle locale et FTTH |
| Cours | Cours 2 · Transmissions radio et antennes |
| Cours | Cours 2 · Téléphonie et réseaux mobiles |
| TD | TD 1 · Fibres optiques et boucle locale |
| TD | TD 2 · Liaisons hertziennes |
| TD | TD 3 · Téléphonie mobile |
| TP | TP 1 · Mesures d'atténuation sur fibre |
| TP | TP 2 · ToIP, SIP et RTP |
| TP | TP 3 · FTTH GPON |
| TP | TP 4 · Antennes |
| TP | TP 5 · Téléphonie 3G et 4G |
| Formules | Quelle formule utiliser ? |

**Wi-Fi avancé**, 116 questions et une fiche de cours :

| Type | QCM |
|---|---|
| Cours | Ressource · 802.1X, EAP et RADIUS |
| Cours | Ressource · NPS, certificats et diagnostic |
| TP | TP · 802.1X NAC avec UniFi et NPS |
| TP | TP · Pont Wi-Fi entre deux sites |

## Fiche de cours (Wi-Fi avancé)

La page **Fiche de cours** (`cours.html?m=wifi-avance`) explique tout le module en 17 parties : 802.1X, EAP/EAPOL et RADIUS (avec un schéma de l'échange), WPA2 Personnel ou Entreprise, VLAN dynamiques, NPS, diagnostic (6272/6273, tcpdump), TP NAC (architecture, switch, routeur Linux, option 43, UniFi, iptables, démonstration), TP pont Wi-Fi (principe, configuration, mesures, Airview, iperf3), rappels Wi-Fi et lexique. Chaque partie a un encadré « À retenir » et un lien vers le QCM correspondant. Les commandes ont un bouton « Copier », et la fiche est imprimable.

## Fiche des formules

La page **Fiche des formules** (`formules.html`) regroupe les 42 formules du cours, des TD et des TP, rangées en 7 familles. Pour chaque formule : la formule mise en forme, le sens de chaque lettre, **quand l'utiliser**, **comment la retenir** et un **exemple** tiré des exercices.

- Méthode en 4 étapes et tableau « l'unité demandée te guide ».
- Outil **« Quelle formule ? »** : on choisit ce qu'on cherche et sa situation, le site amène à la bonne formule.
- Les 5 formules « mères » dont découlent les autres, et les pièges classiques.
- **Mode entraînement** : les formules sont cachées, on les écrit de tête puis on vérifie.
- Recherche instantanée et **version imprimable** (10 pages A4, en deux colonnes).
- QCM associé : **« Quelle formule utiliser ? »** (situation d'exercice → bonne formule).

## Fonctionnalités

- Deux modes : **entraînement** (correction et explication après chaque question) ou **examen** (correction à la fin).
- Questions et réponses **mélangées** à chaque tirage.
- **Examen blanc** : tirage au hasard parmi les cours, les TD et/ou les TP.
- Bouton **« Refaire mes erreurs »** à la fin de chaque QCM.
- **Meilleur score** gardé dans le navigateur (`localStorage`, rien n'est envoyé en ligne).
- Thème sombre par défaut, avec un bouton « Clair / Sombre » dans l'en-tête (choix mémorisé).
- Raccourcis clavier : `A`–`D` (ou `1`–`4`) pour répondre, `Entrée` pour continuer.
- Site statique sans dépendance ni étape de build : il fonctionne aussi en ouvrant `index.html` directement.

## Structure du projet

```
.
├── index.html                  Accueil : liste des matières
├── matiere.html                Page d'une matière : QCM par type + examen blanc
├── quiz.html                   Moteur de QCM (réglages → questions → résultats)
├── formules.html               Fiche des formules (recherche, « Quelle formule ? », mode entraînement)
├── cours.html                  Fiche de cours expliquée (sommaire, schémas d'échanges, commandes)
└── assets/
    ├── css/style.css           Styles (inspirés des sites Debian)
    ├── img/logo.svg
    ├── js/
    │   ├── theme.js            Applique le thème (sombre ou clair) avant l'affichage
    │   ├── core.js             Espace de noms RC, utilitaires, scores, thème, chargement des données
    │   ├── catalogue.js        Liste des matières et des QCM
    │   ├── math.js             Mise en forme des formules (fractions, indices, exposants)
    │   └── pages/
    │       ├── home.js         Script de index.html
    │       ├── matiere.js      Script de matiere.html
    │       ├── quiz.js         Script de quiz.html
    │       ├── formules.js     Script de formules.html
    │       └── cours.js        Script de cours.html
    └── data/
        └── reseaux-acces/      Une banque de questions par fichier
            ├── cours-fibre.js
            ├── td1-fibre.js
            ├── fiche-formules.js   Données de la fiche des formules
            └── …
        └── wifi-avance/
            ├── cours-8021x.js, cours-nps.js, tp-nac.js, tp-bridge.js
            └── fiche-cours.js      Données de la fiche de cours
```

## Ajouter des questions

Chaque fichier de `assets/data/<matiere>/` appelle `RC.registerQuiz` :

```js
RC.registerQuiz("reseaux-acces", "tp3-gpon", [
  {
    question: "Quel profil DBA réserve un débit même s'il n'est pas utilisé ?",
    correct: "Fix",
    wrong: ["Max", "Assure", "Assure+Max"],
    explanation: "Typiquement pour la ToIP : le débit est réservé même sans appel en cours."
  }
]);
```

La bonne réponse est toujours dans `correct` : le site mélange les choix tout seul.

## Ajouter une formule à la fiche

Dans `assets/data/<matiere>/fiche-formules.js`, ajouter un objet dans une famille :

```js
{
  id: "lambda",
  nom: "Longueur d'onde",
  formule: "λ = [c // f]",           // [a // b] = fraction, _{x} = indice, ^{x} = exposant, √{x} = racine
  variantes: ["λ_{m} = [300 // f_{MHz}]"],
  lettres: [["λ", "longueur d'onde (m)"], ["f", "fréquence (Hz)"]],
  quand: "On te donne une fréquence et on parle de taille d'antenne…",
  retenir: "λ en mètres = 300 / f en MHz.",
  exemple: "5 GHz : λ = 6 cm (TP 4).",
  source: "Cours 2 · TP 4"
}
```

Pour qu'elle apparaisse dans l'outil « Quelle formule ? », ajouter aussi un cas `{ si: "...", f: "lambda" }` dans `finder`.

## Ajouter une matière

1. Ajouter un objet dans `assets/js/catalogue.js` (id, titre, code, description, liste des QCM).
2. Créer le dossier `assets/data/<id-matiere>/` avec un fichier `<id-quiz>.js` par QCM.
3. Optionnel : ajouter un lien dans la barre de navigation des trois pages HTML.

## Lancer en local

Ouvrir `index.html` dans un navigateur suffit. Pour un vrai serveur local :

```bash
python3 -m http.server 8000
# puis http://localhost:8000
```

## Mise en ligne (GitHub Pages)

Dans le dépôt : **Settings → Pages → Build and deployment → Source : Deploy from a branch**, puis branche `main`, dossier `/ (root)`, **Save**. Le site est publié en une à deux minutes sur https://ptan07.github.io/Cours-R-vision/.
