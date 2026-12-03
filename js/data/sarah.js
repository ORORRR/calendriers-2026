/* =========================================================
   CALENDRIER DE SARAH — spécial Ragots.

   Chaque jour : une vidéo YouTube.
     type   : une clé de "icones" ci-dessous (choisit l'icône)
     titre  : titre de la carte
     texte  : la phrase qui fait monter le suspense
     lien   : URL de la vidéo  ← à remplacer (Rickroll en attendant)
     bouton : texte du bouton
   ========================================================= */

const VIDEO_A_REMPLACER = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";

/* Titre, phrase et bouton communs à toutes les cases. */
const RAGOT = {
  type: "ragot",
  titre: "Le ragot du jour",
  texte: "Installe-toi bien… tu ne vas pas t’en remettre.",
  bouton: "Découvrir le ragot",
};

const CALENDRIER = {
  annee: 2026,
  heureOuverture: 7, // les cases s'ouvrent le jour J à partir de cette heure
  cleStockage: "avent-sarah", // différente pour chaque calendrier

  libelleJour: "Ragot n°{jour}",

  verrou: {
    symbole: "🤫",
    titre: "Patience",
    texte: "Ce ragot ne peut pas encore être révélé. Rendez-vous le {jour} décembre…",
    texteMatin: "Trop tôt pour les ragots… Celui-ci sera révélé aujourd’hui à partir de {heure}.", // le jour J, avant l'heure d'ouverture
  },

  icones: {
    ragot: "👀",
  },

  /* Ordre d'affichage des cases dans la grille (mélangé exprès). */
  ordre: [13, 2, 21, 8, 17, 5, 24, 11, 1, 19, 6, 15, 10, 23, 3, 18, 7, 22, 14, 4, 20, 9, 16, 12],

  /* Pour personnaliser un jour, remplace  ...RAGOT  par par exemple
     type: "ragot", titre: "…", texte: "…", bouton: "…"  */
  jours: {
    1:  { ...RAGOT, lien: "https://www.youtube.com/shorts/21Fx1TE3av4" },
    2:  { ...RAGOT, lien: "https://youtube.com/shorts/k77gZMtkubs" , heure: 22 }, // s'ouvre à 22h au lieu de 7h
    3:  { ...RAGOT, lien: VIDEO_A_REMPLACER, texte : "Soucis technique le ragot n'est pas encore disponible, revient plus tard", bouton: "Pour patienter...", heure: 20 },
    4:  { ...RAGOT, lien: VIDEO_A_REMPLACER, texte : "Soucis technique le ragot n'est pas encore disponible, revient plus tard", bouton: "Pour patienter..."  },
    5:  { ...RAGOT, lien: VIDEO_A_REMPLACER , texte : "Soucis technique le ragot n'est pas encore disponible, revient plus tard", bouton: "Pour patienter..." },
    6:  { ...RAGOT, lien: VIDEO_A_REMPLACER , texte : "Soucis technique le ragot n'est pas encore disponible, revient plus tard", bouton: "Pour patienter..." },
    7:  { ...RAGOT, lien: VIDEO_A_REMPLACER , texte : "Soucis technique le ragot n'est pas encore disponible, revient plus tard", bouton: "Pour patienter..." },
    8:  { ...RAGOT, lien: VIDEO_A_REMPLACER , texte : "Soucis technique le ragot n'est pas encore disponible, revient plus tard", bouton: "Pour patienter..." },
    9:  { ...RAGOT, lien: VIDEO_A_REMPLACER , texte : "Soucis technique le ragot n'est pas encore disponible, revient plus tard", bouton: "Pour patienter..." },
    10: { ...RAGOT, lien: VIDEO_A_REMPLACER , texte : "Soucis technique le ragot n'est pas encore disponible, revient plus tard", bouton: "Pour patienter..." },
    11: { ...RAGOT, lien: VIDEO_A_REMPLACER , texte : "Soucis technique le ragot n'est pas encore disponible, revient plus tard", bouton: "Pour patienter..." },
    12: { ...RAGOT, lien: VIDEO_A_REMPLACER , texte : "Soucis technique le ragot n'est pas encore disponible, revient plus tard", bouton: "Pour patienter..." },
    13: { ...RAGOT, lien: VIDEO_A_REMPLACER , texte : "Soucis technique le ragot n'est pas encore disponible, revient plus tard", bouton: "Pour patienter..." },
    14: { ...RAGOT, lien: VIDEO_A_REMPLACER , texte : "Soucis technique le ragot n'est pas encore disponible, revient plus tard", bouton: "Pour patienter..." },
    15: { ...RAGOT, lien: VIDEO_A_REMPLACER , texte : "Soucis technique le ragot n'est pas encore disponible, revient plus tard", bouton: "Pour patienter..." },
    16: { ...RAGOT, lien: VIDEO_A_REMPLACER , texte : "Soucis technique le ragot n'est pas encore disponible, revient plus tard", bouton: "Pour patienter..." },
    17: { ...RAGOT, lien: VIDEO_A_REMPLACER , texte : "Soucis technique le ragot n'est pas encore disponible, revient plus tard", bouton: "Pour patienter..." },
    18: { ...RAGOT, lien: VIDEO_A_REMPLACER , texte : "Soucis technique le ragot n'est pas encore disponible, revient plus tard", bouton: "Pour patienter..." },
    19: { ...RAGOT, lien: VIDEO_A_REMPLACER , texte : "Soucis technique le ragot n'est pas encore disponible, revient plus tard", bouton: "Pour patienter..." },
    20: { ...RAGOT, lien: VIDEO_A_REMPLACER, texte : "Soucis technique le ragot n'est pas encore disponible, revient plus tard", bouton: "Pour patienter..."  },
    21: { ...RAGOT, lien: VIDEO_A_REMPLACER, texte : "Soucis technique le ragot n'est pas encore disponible, revient plus tard", bouton: "Pour patienter..."  },
    22: { ...RAGOT, lien: VIDEO_A_REMPLACER , texte : "Soucis technique le ragot n'est pas encore disponible, revient plus tard", bouton: "Pour patienter..." },
    23: { ...RAGOT, lien: VIDEO_A_REMPLACER , texte : "Soucis technique le ragot n'est pas encore disponible, revient plus tard", bouton: "Pour patienter..." },
    24: { ...RAGOT, lien: VIDEO_A_REMPLACER , texte : "Soucis technique le ragot n'est pas encore disponible, revient plus tard", bouton: "Pour patienter..." },
  },
};
