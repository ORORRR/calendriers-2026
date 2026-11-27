/* =========================================================
   CALENDRIER D'ARIANE — contenu.

   Chaque jour :
     type   : une clé de "icones" ci-dessous (choisit l'icône)
     titre  : titre de la carte
     texte  : message affiché
     lien   : (optionnel) URL ouverte par le bouton
     bouton : (optionnel) texte du bouton, "Ouvrir" par défaut
     jeu    : (optionnel) memory | wordle | quiz | attrape | revolte
              → le jeu s'affiche sous le texte (voir js/games/)
   ========================================================= */

const CALENDRIER = {
  annee: 2026,
  cleStockage: "avent-ari", // différente pour chaque calendrier

  libelleJour: "{jour} décembre",

  verrou: {
    symbole: "🔒",
    titre: "Pas encore",
    texte: "Cette case s’ouvre le {jour} décembre. Un peu de patience, ça vaut le coup.",
  },

  icones: {
    chat: "🐱",
    musique: "🎵",
    jeu: "🎮",
    mot: "💌",
    question: "💭",
    cadeau: "🎁",
    bonus: "✨",
  },

  /* Ordre d'affichage des cases dans la grille (mélangé exprès). */
  ordre: [7, 19, 3, 22, 11, 1, 16, 8, 24, 5, 13, 20, 2, 14, 9, 23, 6, 18, 12, 4, 21, 15, 10, 17],

  jours: {
    1: {
      type: "chat",
      titre: "Pour bien commencer",
      texte: "Une de mes vidéos préférées d’internet.",
      lien: "https://youtu.be/UoUEQYjYgf4",
      bouton: "Voir la vidéo",
    },
    2: {
      type: "musique",
      titre: "Une chanson pour toi",
      texte: "Mets tes écouteurs, ferme les yeux deux minutes.",
      lien: "https://www.youtube.com/results?search_query=christmas+jazz+cozy",
      bouton: "Écouter",
    },
    3: {
      type: "mot",
      titre: "Un petit mot",
      texte: "J’aime bien les moments où on se retrouve, même quand ils sont simples.",
    },
    4: {
      type: "jeu",
      jeu: "wordle",
      titre: "Un mot à trouver",
      texte: "Cinq lettres, six essais. Un indice : c’est doux.",
    },
    5: {
      type: "question",
      titre: "Une question",
      texte: "C’est quoi ton plat réconfort après une longue journée ?",
    },
    6: {
      type: "cadeau",
      titre: "Un petit quelque chose",
      texte: "Il y a un petit cadeau qui t’attend, à recevoir quand on se voit. Pas de date imposée.",
    },
    7: {
      type: "chat",
      titre: "Encore un chat",
      texte: "Parce qu’on n’en a jamais assez.",
      lien: "https://www.youtube.com/results?search_query=chat+dr%C3%B4le",
      bouton: "Voir le chat",
    },
    8: {
      type: "musique",
      titre: "Pour se poser",
      texte: "Une playlist pour les trajets ou les soirs de repos.",
      lien: "https://www.youtube.com/results?search_query=lofi+winter",
      bouton: "Écouter",
    },
    9: {
      type: "mot",
      titre: "Un petit mot",
      texte: "Je te souhaite aujourd’hui une pause, un café chaud et une journée qui passe tranquille.",
    },
    10: {
      type: "jeu",
      jeu: "memory",
      titre: "Memory",
      texte: "Retrouve les couples de séries et de films.",
    },
    11: {
      type: "question",
      titre: "Une question",
      texte: "Si on pouvait passer une soirée où tu choisis tout, ce serait quoi ?",
    },
    12: {
      type: "jeu",
      jeu: "quiz",
      titre: "Un petit quiz",
      texte: "Réponds au hasard, ça n’a aucune importance.",
    },
    13: {
      type: "cadeau",
      titre: "Un petit quelque chose",
      texte: "Un autre cadeau t’attend, à ouvrir en vrai quand on se voit.",
    },
    14: {
      type: "chat",
      titre: "Un chat de plus",
      texte: "Pour la pause du milieu du mois.",
      lien: "https://www.youtube.com/results?search_query=chat+qui+ronronne",
      bouton: "Voir le chat",
    },
    15: {
      type: "musique",
      titre: "Une chanson douce",
      texte: "Un titre qui sent le chocolat chaud.",
      lien: "https://www.youtube.com/results?search_query=french+christmas+songs",
      bouton: "Écouter",
    },
    16: {
      type: "mot",
      titre: "Un petit mot",
      texte: "Merci de prendre soin des autres comme tu le fais. N’oublie pas de prendre soin de toi aussi.",
    },
    17: {
      type: "jeu",
      jeu: "attrape",
      titre: "Attrape-les",
      texte: "Tape sur les cœurs et les flocons avant qu’ils disparaissent.",
    },
    18: {
      type: "question",
      titre: "Une question",
      texte: "Un souvenir de Noël que tu aimes encore ?",
    },
    19: {
      type: "jeu",
      jeu: "revolte",
      titre: "ACAB : mini révolte",
      texte: "Les décrets tombent. Arrête-les avec tes tracts.",
    },
    20: {
      type: "cadeau",
      titre: "Un petit quelque chose",
      texte: "Encore un petit cadeau en attente, pour quand on se voit.",
    },
    21: {
      type: "musique",
      titre: "Le jour le plus court",
      texte: "C’est le solstice : demain les jours rallongent. Une chanson pour ça.",
      lien: "https://www.youtube.com/results?search_query=winter+solstice+music",
      bouton: "Écouter",
    },
    22: {
      type: "mot",
      titre: "Un petit mot",
      texte: "Je suis content·e de t’avoir rencontrée cette année.",
    },
    23: {
      type: "chat",
      titre: "Le dernier chat",
      texte: "Veille de Noël. Lui aussi attend avec impatience.",
      lien: "https://www.youtube.com/results?search_query=chat+noel",
      bouton: "Voir le chat",
    },
    24: {
      type: "cadeau",
      titre: "Joyeux Noël",
      texte: "Un cadeau plus gros t’attend en vrai. Passe un très beau Noël, et prends soin de toi. ♥",
    },
  },
};
