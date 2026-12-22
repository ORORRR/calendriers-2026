/* =========================================================
   CALENDRIER DU G

   Chaque jour :
     type   : une clé de "icones" ci-dessous (choisit l'icône)
     titre  : titre de la carte
     texte  : la petite phrase d'accroche
     bouton : texte du bouton
     lien   : URL de la vidéo, ouverte par le bouton  ← à remplacer (Rickroll en attendant)
     image  : OU une photo (rangée dans img/le-g/), révélée dans la carte quand on clique le bouton
     images : OU plusieurs photos, affichées en carrousel (flèches / glisser du doigt)
     legende: (optionnel, avec une ou des photos) petit texte affiché sous la photo,
              commun à toutes les photos du carrousel

   Un jour a soit une vidéo (lien), soit une photo (image), soit un carrousel (images).
   Exemple d'un jour avec une photo :
     5: { type: "cadeau", titre: "Paf", texte: "Surprise du 5 décembre", bouton: "Ouvrir", image: "jour5.jpg", legende: "Petit texte sous la photo" },
   Exemple d'un jour avec un carrousel :
     10: { type: "video", titre: "Bam", texte: "Surprise du 10 décembre", bouton: "Ouvrir", legende: "Légende commune",
           images: ["jour10-a.jpeg", "jour10-b.jpeg", "jour10-c.png"] },
   ========================================================= */

const VIDEO_A_REMPLACER = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";

const CALENDRIER = {
  annee: 2026,
  heureOuverture: 9, // les cases s'ouvrent le jour J à partir de cette heure
  cleStockage: "avent-le-g", // différente pour chaque calendrier
  dossierImages: "img/le-g/", // où sont rangées les photos des jours

  libelleJour: "", // rien au-dessus du titre (le texte donne déjà la date)

  verrou: {
    symbole: "❄️",
    titre: "Encore gelée",
    texte: "Cette case dégèle le {jour} décembre. Encore un peu de patience…",
    texteMatin: "Encore gelée ce matin… Elle dégèle aujourd’hui à partir de {heure}.", // le jour J, avant l'heure d'ouverture
  },

  icones: {
    sapin: "🎄",
    flocon: "❄️",
    video: "🎬",
    etoile: "⭐",
    cadeau: "🎁",
    lune: "🌙",
    musique: "🎵",
    fusee: "🚀",
  },

  /* Ordre d'affichage des cases dans la grille (mélangé exprès). */
  ordre: [9, 16, 4, 22, 1, 13, 20, 7, 18, 11, 24, 3, 15, 6, 21, 10, 2, 17, 23, 8, 14, 5, 19, 12],

  jours: {
    1:  { type: "sapin",   titre: "Boum",  texte: "Surprise du 1er décembre",   bouton: "Ouvrir", image: "jour1.png" , legende: "Fan picture avec Federer"},
    2:  { type: "flocon",  titre: "Bam",   texte: "Surprise du 2 décembre",     bouton: "Ouvrir",  image: "jour2.png", legende: "Le G et Brad Pitt" },
    3:  { type: "video",   titre: "Wahou", texte: "Surprise du 3 décembre",     bouton: "Ouvrir", image: "jour3.png" , legende: "Un JT surprennant" },
    4:  { type: "etoile",  titre: "Tadaa", texte: "Surprise du 4 décembre",     bouton: "Ouvrir", image: "jour4.jpeg" , legende: "Une partie de cartes endiablée" },
    5:  { type: "cadeau",  titre: "Paf",   texte: "Surprise du 5 décembre",     bouton: "Ouvrir", image: "jour5.jpeg" , legende: "Le G dog sitter pro" },
    6:  { type: "lune",    titre: "Pouf",  texte: "Surprise du 6 décembre",     bouton: "Ouvrir", image: "jour6.gif" , legende: "Ca triche au bac (ou au MST)..." },
    7:  { type: "musique", titre: "Bim",   texte: "Surprise du 7 décembre",     bouton: "Ouvrir",  image: "jour7.jpeg" , legende: "Reconversion McChef" },
    8:  { type: "fusee",   titre: "Zoum",  texte: "Surprise du 8 décembre",     bouton: "Ouvrir",image: "jour8.jpeg" , legende: "En battle avec Tony" },
    9:  { type: "flocon",  titre: "Boum",  texte: "Surprise du 9 décembre",     bouton: "Ouvrir", image: "jour9.jpeg", legende: "A Fort Boyard" },
    10: { type: "video",   titre: "Bam",   texte: "Surprise du 10 décembre",    bouton: "Ouvrir", legende: "Le G à la page",
          images: ["jour10-a.jpeg", "jour10-b.jpeg", "jour10-c.jpeg", "jour10-d.png", "jour10-e.png", "jour10-f.png"] },
    11: { type: "etoile",  titre: "Wahou", texte: "Surprise du 11 décembre",    bouton: "Ouvrir", image: "jour11.gif" , legende: "Whouuuuuu !" },
    12: { type: "cadeau",  titre: "Tadaa", texte: "Surprise du 12 décembre",    bouton: "Ouvrir", image: "jour12.jpg", legende: "Tu tires ou tu pointes ?" },
    13: { type: "lune",    titre: "Paf",   texte: "Surprise du 13 décembre",    bouton: "Ouvrir",  image: "jour13.GIF", legende: "ACAB" },
    14: { type: "sapin",   titre: "Pouf",  texte: "Surprise du 14 décembre",    bouton: "Ouvrir", image: "jour14.JPG" , legende: "Bras de fer avec le goat !" },
    15: { type: "musique", titre: "Bim",   texte: "Surprise du 15 décembre",    bouton: "Ouvrir", image: "jour15.jpg" , legende: "Sous l'océan ! 🎵🎵🎵" },
    16: { type: "fusee",   titre: "Zoum",  texte: "Surprise du 16 décembre",    bouton: "Ouvrir", legende: "hummmm....",
          images: ["jour16-a.jpeg", "jour16-b.jpeg", "jour16-c.jpeg", "jour16-d.jpeg"] },
    17: { type: "flocon",  titre: "Boum",  texte: "Surprise du 17 décembre",    bouton: "Ouvrir", legende: "007",
          images: ["jour17-a.jpeg", "jour17-b.jpeg", "jour17-c.jpeg", "jour17-d.jpeg"] },
    18: { type: "video",   titre: "Bam",   texte: "Surprise du 18 décembre",    bouton: "Ouvrir",  legende: "Attrapez les tous",
          images: ["jour18-a.jpeg", "jour18-b.jpeg"] },
    19: { type: "etoile",  titre: "Wahou", texte: "Surprise du 19 décembre",    bouton: "Ouvrir", image: "jour19.jpeg", legende:"C'est mon dernier mot Jean-Pierre" },
    20: { type: "cadeau",  titre: "Tadaa", texte: "Surprise du 20 décembre",    bouton: "Ouvrir",  images: ["jour20-a.gif", "jour20-b.gif"], legend:"Ca glisse!" },
    21: { type: "lune",    titre: "Paf",   texte: "Surprise du 21 décembre",    bouton: "Ouvrir", legende:"Le match de l'année", images: ["jour21-a.jpeg", "jour21-b.jpeg", "jour21-c.jpeg", "jour21-d.jpeg", "jour21-e.jpeg", "jour21-f.jpeg","jour21-g.jpeg","jour21-h.jpeg", "jour21-i.jpeg", "jour21-j.jpeg"] },
    22: { type: "musique", titre: "Pouf",  texte: "Surprise du 22 décembre",    bouton: "Ouvrir", images: ["jour22-a.png", "jour22-b.png","jour22-b.png","jour22-b.png","jour22-b.png","jour22-b.png", "jour22-c.png"], legend:"Bon appétit !" },
    23: { type: "fusee",   titre: "Bim",   texte: "Surprise du 23 décembre",    bouton: "Ouvrir", lien: VIDEO_A_REMPLACER },
    24: { type: "sapin",   titre: "Zoum",  texte: "Surprise du 24 décembre",    bouton: "Ouvrir", lien: VIDEO_A_REMPLACER },
  },
};
