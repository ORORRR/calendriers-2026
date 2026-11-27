/* =========================================================
   MINI-JEUX — registre et utilitaires communs.

   Chaque jeu est dans son propre fichier et s'enregistre dans JEUX :
     JEUX.monJeu = function (zone) { ... }

   Il reçoit l'élément où s'afficher. S'il tourne en continu
   (timer, animation), il renvoie une fonction d'arrêt, appelée
   quand on ferme la carte.

   Pour ajouter un jeu : créer js/games/mon-jeu.js, l'inclure dans
   la page HTML du calendrier, puis l'utiliser dans js/data/<prénom>.js
   avec  jeu: "monJeu".
   ========================================================= */

const JEUX = {};

function melanger(liste) {
  for (let i = liste.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [liste[i], liste[j]] = [liste[j], liste[i]];
  }
  return liste;
}

function auHasard(liste) {
  return liste[Math.floor(Math.random() * liste.length)];
}

function borner(valeur, min, max) {
  return Math.max(min, Math.min(max, valeur));
}
