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

## Tester en local

Ouvrir `d-r-a-m-a.html` (Ariane), `l-e-s.html` (Sarah) ou `l-e-g.html` (Le G) dans un navigateur.

Pour voir toutes les cases avant décembre : ajouter `#preview` à l’URL
(ex. `l-e-s.html#preview`).

## Mettre en ligne

- **GitHub Pages** : pousser le dépôt, puis *Settings → Pages → Deploy from a branch* (`main`, dossier `/`).
- **Vercel** : *Add New → Project*, importer le dépôt, preset « Other », aucune commande de build.

Les adresses seront alors `…/d-r-a-m-a.html`, `…/l-e-s.html` et `…/l-e-g.html`.
