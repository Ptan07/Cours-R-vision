# Révision cours

Site de révision avec des **QCM sur les cours, les TD et les TP**, matière par matière, plus un **examen blanc** qui mélange tout.

- **Site en ligne :** https://ptan07.github.io/Cours-R-vision/
- **Dépôt GitHub :** https://github.com/Ptan07/Cours-R-vision

## Contenu actuel

**Réseaux d'accès (R&T, semestre 3)**, environ 300 questions :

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
└── assets/
    ├── css/style.css           Styles (inspirés des sites Debian)
    ├── img/logo.svg
    ├── js/
    │   ├── theme.js            Applique le thème (sombre ou clair) avant l'affichage
    │   ├── core.js             Espace de noms RC, utilitaires, scores, thème, chargement des données
    │   ├── catalogue.js        Liste des matières et des QCM
    │   └── pages/
    │       ├── home.js         Script de index.html
    │       ├── matiere.js      Script de matiere.html
    │       └── quiz.js         Script de quiz.html
    └── data/
        └── reseaux-acces/      Une banque de questions par fichier
            ├── cours-fibre.js
            ├── td1-fibre.js
            └── …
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
