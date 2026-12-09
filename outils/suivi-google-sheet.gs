/* =========================================================
   SUIVI DES OUVERTURES — script Google Apps Script
   À copier dans le Google Sheet (Extensions > Apps Script), voir README.

   À chaque ouverture de case :
     - ajoute une ligne dans la 1re feuille du Sheet
     - envoie un mail au propriétaire du Sheet
   ========================================================= */

// Calendriers acceptés (cleStockage → nom affiché). Les autres envois sont ignorés.
const NOMS = {
  "avent-ari": "Ariane",
  "avent-sarah": "Sarah",
  "avent-le-g": "Le G",
};

// true  : un mail à chaque ouverture (même quand une case est rouverte)
// false : un mail seulement la 1re fois qu'une case est ouverte sur un appareil
const MAIL_A_CHAQUE_OUVERTURE = true;

function doPost(e) {
  let donnees;
  try {
    donnees = JSON.parse(e.postData.contents);
  } catch (erreur) {
    return ContentService.createTextOutput("ignoré");
  }

  const qui = NOMS[donnees.calendrier];
  const jour = parseInt(donnees.jour, 10);
  if (!qui || !(jour >= 1 && jour <= 31)) return ContentService.createTextOutput("ignoré");

  const premiereFois = donnees.premiereFois === true;
  const appareil = nomAppareil(String(donnees.appareil || ""));

  const feuille = SpreadsheetApp.getActiveSpreadsheet().getSheets()[0];
  if (feuille.getLastRow() === 0) {
    feuille.appendRow(["Date", "Calendrier", "Jour", "1re ouverture", "Appareil"]);
    feuille.setFrozenRows(1);
  }
  feuille.appendRow([new Date(), qui, jour, premiereFois ? "oui" : "non (réouverture)", appareil]);

  if (MAIL_A_CHAQUE_OUVERTURE || premiereFois) {
    const sujet = premiereFois
      ? `🎄 ${qui} a ouvert le jour ${jour}`
      : `🎄 ${qui} a rouvert le jour ${jour}`;
    const corps = `${sujet} (${appareil}).\n\nHistorique : ${SpreadsheetApp.getActiveSpreadsheet().getUrl()}`;
    MailApp.sendEmail(Session.getEffectiveUser().getEmail(), sujet, corps);
  }

  return ContentService.createTextOutput("ok");
}

/* Résume le navigateur en un nom lisible (iPhone, Android, Mac…). */
function nomAppareil(ua) {
  if (/iPhone/.test(ua)) return "iPhone";
  if (/iPad/.test(ua)) return "iPad";
  if (/Android/.test(ua)) return "Android";
  if (/Macintosh/.test(ua)) return "Mac";
  if (/Windows/.test(ua)) return "Windows";
  if (/Linux/.test(ua)) return "Linux";
  return "autre";
}

/* À lancer une fois depuis l'éditeur (bouton ▶ Exécuter) pour donner les autorisations
   et vérifier que la ligne + le mail arrivent bien. Supprimez ensuite la ligne de test. */
function tester() {
  doPost({ postData: { contents: JSON.stringify({ calendrier: "avent-le-g", jour: 1, premiereFois: true, appareil: "test" }) } });
}
