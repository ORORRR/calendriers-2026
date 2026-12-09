# Calendriers de l’Avent 2026

Site statique (HTML/CSS/JS, sans build ni dépendance) avec un calendrier par personne.

| Page             | Contenu              | Thème                    |
| ---------------- | -------------------- | ------------------------ |
| `d-r-a-m-a.html` | `js/data/arianne.js` | `css/themes/arianne.css` |
| `l-e-s.html`     | `js/data/sarah.js`   | `css/themes/sarah.css`   |
| `l-e-g.html`     | `js/data/le-g.js`    | `css/themes/le-g.css`    |

```
css/style.css          mise en page commune (pensée mobile d’abord)
css/themes/            couleurs et polices de chaque calendrier
js/data/               contenu des 24 cases de chaque calendrier  ← à modifier
js/app.js              logique commune : grille, dates, fenêtre, sauvegarde
js/decor.js            fond animé : halos lumineux + étoiles qui scintillent
js/games/              un fichier par mini-jeu (+ utils.js : registre JEUX et helpers)
  memory-couples.js    liste des couples du memory (6 tirés au hasard par partie)
img/memory/            photos des personnages du memory (noms dans memory-couples.js)
```

## Ajouter un calendrier

1. Copier `js/data/sarah.js` → `js/data/<prénom>.js` et changer **`cleStockage`** (sinon les cases ouvertes se mélangent).
2. Copier `css/themes/sarah.css` → `css/themes/<prénom>.css` et adapter les couleurs.
3. Copier `l-e-s.html` → `<nom>.html`, puis changer les deux chemins ci-dessus et les textes de l’en-tête.

## Ajouter un mini-jeu

Créer `js/games/mon-jeu.js` (`JEUX.monJeu = function (zone) { … }`), ajouter sa balise `<script>`
dans la page HTML du calendrier, puis l’utiliser dans son fichier de contenu avec `jeu: "monJeu"`.

## Mettre plusieurs photos sur un jour (carrousel)

Dans un fichier de contenu, utiliser `images` (une liste) au lieu de `image` :

```js
10: { titre: "Bam", texte: "", bouton: "Ouvrir", legende: "Légende commune à toutes les photos",
      images: ["jour10-a.jpeg", "jour10-b.jpeg", "jour10-c.png"] },
```

Le bouton « Ouvrir » révèle les photos ; on passe de l’une à l’autre en glissant du doigt ou avec les flèches.
Les photos sont cherchées dans le `dossierImages` du calendrier (ex. `img/le-g/`).

## Partager une playlist (Deezer / Spotify)

Dans n’importe quel fichier de contenu, ajouter `playlist` à un jour :

```js
5: { titre: "Jour 5", texte: "", bouton: "Ouvrir", playlist: {
      texte: "Écoute-la sur ton appli préférée :",   // optionnel
      deezer: "https://link.deezer.com/…",
      spotify: "https://open.spotify.com/playlist/…",
    } },
```

Le bouton « Ouvrir » fait alors apparaître un bouton Deezer et un bouton Spotify, chacun avec son logo.
Un seul des deux liens suffit : seul le bouton correspondant s’affiche.
Le `texte` de la playlist (optionnel) apparaît en dessous des boutons, après le clic.

## Être prévenue quand une case est ouverte (Google Sheet + mail)

Chaque ouverture de case (y compris les réouvertures) ajoute une ligne dans un Google Sheet
(date, calendrier, jour, 1re ouverture ou non, type d’appareil) et envoie un mail.
Rien n’est envoyé en mode `#preview`, ni pour un clic sur une case encore verrouillée.

Mise en place (une seule fois, valable pour les trois calendriers) :

1. Créer un Google Sheet vide (ex. « Suivi calendriers »).
2. Dans le Sheet : *Extensions → Apps Script*. Effacer le code présent, coller tout le contenu
   de `outils/suivi-google-sheet.gs`, puis enregistrer (💾).
3. Dans la liste des fonctions en haut, choisir `tester` puis *▶ Exécuter*. Google demande des
   autorisations : *Examiner les autorisations* → votre compte → *Paramètres avancés* →
   *Accéder au projet (non sécurisé)* → *Autoriser*. Une ligne de test doit apparaître dans le
   Sheet et un mail arriver (on peut ensuite supprimer la ligne de test, **pas** la ligne d’en-tête).
4. *Déployer → Nouveau déploiement* → roue dentée → *Application Web*.
   - *Exécuter en tant que* : **Moi**
   - *Qui a accès* : **Tout le monde**
   → *Déployer*, puis copier l’**URL de l’application Web** (elle finit par `/exec`).
5. Coller cette URL dans `js/app.js` : `const URL_SUIVI = "https://script.google.com/macros/s/…/exec";`
   puis remettre le site en ligne.

Pour ne recevoir un mail qu’à la 1re ouverture d’une case (les réouvertures restant notées dans
le Sheet) : mettre `MAIL_A_CHAQUE_OUVERTURE = false` dans le script. Après toute modification du
script : *Déployer → Gérer les déploiements* → ✏️ → *Version : Nouvelle version* → *Déployer*
(l’URL ne change pas).

Pour ajouter un calendrier au suivi : ajouter sa `cleStockage` dans `NOMS` en haut du script.

## Tester en local

Ouvrir `d-r-a-m-a.html` (Ariane), `l-e-s.html` (Sarah) ou `l-e-g.html` (Le G) dans un navigateur.

Pour voir toutes les cases avant décembre : ajouter `#preview` à l’URL
(ex. `l-e-s.html#preview`).

## Mettre en ligne

- **GitHub Pages** : pousser le dépôt, puis *Settings → Pages → Deploy from a branch* (`main`, dossier `/`).
- **Vercel** : *Add New → Project*, importer le dépôt, preset « Other », aucune commande de build.

Les adresses seront alors `…/d-r-a-m-a.html`, `…/l-e-s.html` et `…/l-e-g.html`.
