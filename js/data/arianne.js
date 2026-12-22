/* =========================================================
   CALENDRIER D'ARIANE — contenu.

   Chaque jour :
     titre  : titre de la carte
     texte  : message affiché ("\n" = retour à la ligne, "\n\n" = ligne vide)
     lien   : (optionnel) URL ouverte par le bouton
     bouton : (optionnel) texte du bouton, "Ouvrir" par défaut
     playlist : (optionnel) { texte: "...", deezer: "url", spotify: "url" }
              → le bouton affiche un bouton Deezer et/ou Spotify (un seul des deux suffit),
                avec le texte (optionnel) juste en dessous
     jeu    : (optionnel) memory | wordle | quiz | attrape | revolte
              → le jeu s'affiche sous le texte (voir js/games/)
     icone  : (optionnel) pour forcer l'icône d'un jour, ex. icone: "🦌"

   Sinon, l'icône est choisie automatiquement dans la liste "icones",
   à tour de rôle (jour 1 → 1re icône, jour 2 → 2e, etc.).
   ========================================================= */

const CALENDRIER = {
  annee: 2026,
  heureOuverture: 5, // les cases s'ouvrent le jour J à partir de cette heure
  cleStockage: "avent-ari", // différente pour chaque calendrier
  dossierImages: "img/dramagouine/", // où sont rangées les photos des jours

  libelleJour: "{jour} décembre",

  verrou: {
    symbole: "🔒",
    titre: "Pas encore",
    texte: "Cette case s’ouvre le {jour} décembre. Un peu de patience...",
    texteMatin: "Encore un peu tôt ! Cette case s’ouvre aujourd’hui à partir de {heure}.", // le jour J, avant l'heure d'ouverture
  },

  icones: ["🎄", "❄️", "🔔", "⭐", "🌙", "⛄", "✨", "🎁"],

  /* Ordre d'affichage des cases dans la grille (mélangé exprès). */
  ordre: [7, 19, 3, 22, 11, 1, 16, 8, 24, 5, 13, 20, 2, 14, 9, 23, 6, 18, 12, 4, 21, 15, 10, 17],

  jours: {
    1:  { titre: "Jour 1", texte: "Une de mes vidéos préférées d'internet", bouton: "Ouvrir", lien: "https://youtu.be/UoUEQYjYgf4" },
    2:  { titre: "Jour 2", texte: "", bouton: "Ouvrir", lien: "https://www.instagram.com/reel/DQ7SkduiE_Z/" },
    3:  { titre: "Jour 3", texte : "", bouton: "Ouvrir",lien:"https://www.instagram.com/reel/DcWwkkqy04v/", heure:3},
    // 4:  { titre: "Jour 4", texte: "", bouton: "Ouvrir", jeu: "wordle" },
    4:  { titre: "Jour 4", texte: "Pour te motiver pour ta journée chargée 🫶", bouton: "Ouvrir" , lien:"https://www.instagram.com/reel/DdQLYVIIh5J/"},
    5:  { titre: "Jour 5", texte: "Pour occuper tes trajets en train", bouton: "Ouvrir", playlist: {
          texte: "Une playlist que j'ai faite cet été pour cataloguer des musiques lesbiennes fun(pas déprimantes) : y a quelques sons par artiste, en guise d'exemples.\n\nje suis curieuse de savoir ce que tu connais déjà ou pas hihi",
          deezer: "https://link.deezer.com/s/35988KvX8D2wkL7YMATiX",
          spotify: "https://open.spotify.com/playlist/2N9OjS9ouMagRpFxTV5Dje?si=Ehmdh25MTAmzpNO-a9ER3w",
        } },
    6:  { titre: "Jour 6", texte: "", lien: "https://www.instagram.com/p/DCkEnr3SOBk", bouton: "Ouvrir" },
    7:  { titre: "Jour 7", texte: "", lien: "https://www.instagram.com/reel/DZ3fkjwBNnC/" , bouton: "Ouvrir"},
    8:  { titre: "Jour 8", texte: "", bouton: "Ouvrir", image: "jour8.jpeg"},
    9:  { titre: "Jour 9", texte: "Mini jeu : MEMORY\nRetrouve les couples lesbiens ! ", bouton: "Ouvrir", jeu: "memory" },
    10: { titre: "Jour 10", texte: "", bouton: "Ouvrir", lien:"https://www.instagram.com/p/DDRvTXKJedo"  },
    11: { titre: "Jour 11", texte: "", bouton: "Ouvrir", lien:"https://www.instagram.com/reel/DcOd6TUJie-" },
    12: { titre: "Jour 12", texte: "", bouton: "Ouvrir", lien: "https://www.instagram.com/p/DgTK2q_yTc_"},
    13: { titre: "Jour 13", texte: "", bouton: "Ouvrir", lien :"https://www.instagram.com/reel/DKAFuJ2RCzT/?lqvp=MXc1cmp5eTl2NTFodQ==" },
    14: { titre: "Jour 14", texte: "", bouton: "Ouvrir", lien:"https://www.instagram.com/reel/DPhdxFjCfYf/?bqrl=MWhidWYxZGRhYjNoZw=="},
    15: { titre: "Jour 15", texte: "", bouton: "Ouvrir", lien:"https://www.instagram.com/reel/DNLn6RAJiSO/?fqnt=eXV5MDlienMzYjZw"},
    16: { titre: "Jour 16", texte: "", bouton: "Ouvrir", lien:"https://www.instagram.com/reel/DeTPrMku4nH/?cnvx=MW13aHNwOHphc3UzZw==" }, // ou image
    17: { titre: "Jour 17", texte: "Le contenu n'est pas encore disponible, revient plus tard", bouton: "Ouvrir"}, // image : a flower for you cus i like your butt
    18: { titre: "Jour 18", texte: "", bouton: "Ouvrir", lien:"https://www.instagram.com/reel/DK3KPl-Pzkq/?avpt=MWxhM3d0ZGk5OWVmMA==" },
    19: { titre: "Jour 19", texte: "", bouton: "Ouvrir", lien:"https://www.instagram.com/reel/DfYNCA2CKZE/?hvrq=dGo2dXQ3ZDlldnR0"},
    20: { titre: "Jour 20", texte: "", bouton: "Ouvrir", lien:"https://www.instagram.com/reel/De5WQfgzMdb/?knvt=MXRpNnM0bDducXBq" },
    21: { titre: "Jour 21", texte: "Le contenu n'est pas encore disponible, revient plus tard", bouton: "Ouvrir"}, // image chocolat chaud
    22: { titre: "Jour 22", texte: "", bouton: "Ouvrir", playlist: {
          texte: "",
          deezer: "https://link.deezer.com/s/35ja5wvH4h5q0i1qMi785"
        }},
    23: { titre: "Jour 23", texte: "", bouton: "Ouvrir", lien:"https://www.instagram.com/reel/DHgcg9JJ0ff/?hvrq=czZjaWc2cWN6bDN4" },
    24: { titre: "Jour 24", texte: "", bouton: "Ouvrir", lien:"https://www.instagram.com/reel/DfsZ5y8TbiB/?cnvx=MXg2MDFtNDFsMDd3cw==" },
  },
};
