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

const CALENDRIER = {
  annee: 2026,
  cleStockage: "avent-sarah", // différente pour chaque calendrier

  libelleJour: "Ragot n°{jour}",

  verrou: {
    symbole: "🤫",
    titre: "Patience",
    texte: "Ce ragot ne peut pas encore être révélé. Rendez-vous le {jour} décembre…",
  },

  icones: {
    chut: "🤫",
    the: "☕",
    oeil: "👀",
    enquete: "🕵️‍♀️",
    appel: "📞",
    bisou: "💋",
    voyance: "🔮",
    bombe: "💣",
    noel: "🎀",
  },

  /* Ordre d'affichage des cases dans la grille (mélangé exprès). */
  ordre: [13, 2, 21, 8, 17, 5, 24, 11, 1, 19, 6, 15, 10, 23, 3, 18, 7, 22, 14, 4, 20, 9, 16, 12],

  jours: {
    1:  { type: "chut",    titre: "Le premier ragot",       texte: "On commence en douceur… enfin, en théorie. Installe-toi bien.",               lien: VIDEO_A_REMPLACER, bouton: "Voir le ragot" },
    2:  { type: "the",     titre: "Thé brûlant",            texte: "Le thé est servi. Attention, ça brûle un peu.",                               lien: VIDEO_A_REMPLACER, bouton: "Voir le ragot" },
    3:  { type: "oeil",    titre: "Vu, entendu",            texte: "Quelqu’un a vu quelque chose. Et ce quelqu’un a parlé.",                       lien: VIDEO_A_REMPLACER, bouton: "Voir le ragot" },
    4:  { type: "enquete", titre: "Enquête en cours",       texte: "Les indices s’accumulent. Il ne manque plus que toi.",                        lien: VIDEO_A_REMPLACER, bouton: "Voir le ragot" },
    5:  { type: "appel",   titre: "Appel masqué",           texte: "Numéro inconnu. Une seule phrase : « Regarde ça. »",                           lien: VIDEO_A_REMPLACER, bouton: "Voir le ragot" },
    6:  { type: "bisou",   titre: "On dit que…",            texte: "Non. Il vaut mieux que tu voies par toi-même.",                               lien: VIDEO_A_REMPLACER, bouton: "Voir le ragot" },
    7:  { type: "voyance", titre: "Prédiction",             texte: "La boule de cristal est formelle : tu vas adorer celui-là.",                  lien: VIDEO_A_REMPLACER, bouton: "Voir le ragot" },
    8:  { type: "the",     titre: "Deuxième tasse",         texte: "Tu croyais avoir tout entendu ? Ressers-toi.",                                lien: VIDEO_A_REMPLACER, bouton: "Voir le ragot" },
    9:  { type: "chut",    titre: "Entre nous",             texte: "Ce qui se dit ici reste ici. Promis ?",                                       lien: VIDEO_A_REMPLACER, bouton: "Voir le ragot" },
    10: { type: "oeil",    titre: "Le détail qui tue",      texte: "Un détail que personne n’a remarqué. Sauf nous.",                             lien: VIDEO_A_REMPLACER, bouton: "Voir le ragot" },
    11: { type: "bombe",   titre: "Petite bombe",           texte: "Prépare-toi, celui-là fait du bruit.",                                        lien: VIDEO_A_REMPLACER, bouton: "Voir le ragot" },
    12: { type: "enquete", titre: "Dossier classé… ou pas", texte: "Ils pensaient que l’affaire était close. Grosse erreur.",                     lien: VIDEO_A_REMPLACER, bouton: "Voir le ragot" },
    13: { type: "appel",   titre: "Message vocal",          texte: "3 minutes 47. Aucune seconde de trop.",                                       lien: VIDEO_A_REMPLACER, bouton: "Voir le ragot" },
    14: { type: "bisou",   titre: "Mi-parcours",            texte: "Treize ragots derrière toi. Les meilleurs restent à venir.",                  lien: VIDEO_A_REMPLACER, bouton: "Voir le ragot" },
    15: { type: "voyance", titre: "Les cartes ont parlé",   texte: "Le tirage est sans appel : scandale en vue.",                                 lien: VIDEO_A_REMPLACER, bouton: "Voir le ragot" },
    16: { type: "the",     titre: "Thé glacé",              texte: "Celui-là, on le sert froid.",                                                 lien: VIDEO_A_REMPLACER, bouton: "Voir le ragot" },
    17: { type: "chut",    titre: "Source anonyme",         texte: "Notre source a demandé à rester anonyme. Tu vas vite comprendre pourquoi.",   lien: VIDEO_A_REMPLACER, bouton: "Voir le ragot" },
    18: { type: "oeil",    titre: "Pris sur le fait",       texte: "Il y a des images. Évidemment qu’il y a des images.",                         lien: VIDEO_A_REMPLACER, bouton: "Voir le ragot" },
    19: { type: "enquete", titre: "Rebondissement",         texte: "Tout ce que tu croyais savoir vient de changer.",                             lien: VIDEO_A_REMPLACER, bouton: "Voir le ragot" },
    20: { type: "bombe",   titre: "Alerte rouge",           texte: "Niveau de croustillant : maximal. Tu es prévenue.",                           lien: VIDEO_A_REMPLACER, bouton: "Voir le ragot" },
    21: { type: "appel",   titre: "Ligne sécurisée",        texte: "Réservé à tes yeux. Vérifie que personne ne regarde par-dessus ton épaule.",  lien: VIDEO_A_REMPLACER, bouton: "Voir le ragot" },
    22: { type: "voyance", titre: "Révélation",             texte: "Le voile se lève. Enfin.",                                                    lien: VIDEO_A_REMPLACER, bouton: "Voir le ragot" },
    23: { type: "bisou",   titre: "L’avant-dernier",        texte: "Plus qu’un. Et crois-moi, tu n’es pas prête.",                                lien: VIDEO_A_REMPLACER, bouton: "Voir le ragot" },
    24: { type: "noel",    titre: "Le grand ragot de Noël", texte: "On a gardé le meilleur pour la fin. Joyeux Noël, Sarah 💋",                    lien: VIDEO_A_REMPLACER, bouton: "Découvrir le grand ragot" },
  },
};
