/* =========================================================
   LOGIQUE DU CALENDRIER (commune à tous les calendriers)
   Le contenu vient de l'objet CALENDRIER défini dans js/data/<prénom>.js.

   - affiche la grille des cases
   - ouvre une case seulement à partir du bon jour de décembre
   - mémorise les cases déjà ouvertes (localStorage)
   ========================================================= */

const { annee, heureOuverture, cleStockage, libelleJour, verrou, icones, ordre, jours } = CALENDRIER;

const grille = document.getElementById("grille");
const voile = document.getElementById("voile");
const contenu = document.getElementById("carte-contenu");
const boutonFermer = document.getElementById("fermer");

/* Mode aperçu : toutes les cases ouvertes.
   Activé uniquement avec #preview à la fin de l'URL. */
let modeApercu = location.hash === "#preview";
let arreterJeu = null;
const casesVues = chargerCasesVues();

/* Remplace {jour} et {heure} dans un texte du fichier de contenu. */
function avecJour(modele, jour) {
  return modele.replaceAll("{jour}", jour).replaceAll("{heure}", `${heureDuJour(jour)}h`);
}

/* Icône d'un jour, selon ce que le fichier de contenu définit :
   - "icone" sur le jour            → cette icône
   - "icones" est une liste         → à tour de rôle selon le jour
   - "icones" est un objet par type → icône du type du jour */
function iconeDuJour(jour) {
  const surprise = jours[jour];
  if (surprise.icone) return surprise.icone;
  if (Array.isArray(icones)) return icones[(jour - 1) % icones.length];
  return icones[surprise.type];
}

/* ---------- Sauvegarde ---------- */

function chargerCasesVues() {
  try {
    return JSON.parse(localStorage.getItem(cleStockage)) || {};
  } catch {
    return {};
  }
}

function sauverCasesVues() {
  try {
    localStorage.setItem(cleStockage, JSON.stringify(casesVues));
  } catch {
    // Stockage indisponible (navigation privée…) : on continue sans.
  }
}

/* ---------- Dates ---------- */

/* Heure d'ouverture d'un jour : celle du jour s'il en a une ("heure: 14"), sinon celle du calendrier. */
function heureDuJour(jour) {
  return jours[jour].heure ?? heureOuverture;
}

/* Une case s'ouvre le jour J de décembre, à partir de l'heure d'ouverture (heure du téléphone). */
function estDisponible(jour) {
  if (modeApercu) return true;
  const ouverture = new Date(annee, 11, jour, heureDuJour(jour));
  return new Date() >= ouverture;
}

/* Vrai si on est bien le jour J, mais avant l'heure d'ouverture. */
function estTropTotCeJour(jour) {
  const maintenant = new Date();
  return (
    maintenant.getFullYear() === annee &&
    maintenant.getMonth() === 11 &&
    maintenant.getDate() === jour &&
    maintenant.getHours() < heureDuJour(jour)
  );
}

/* ---------- Grille ---------- */

function dessinerGrille() {
  grille.replaceChildren(...ordre.map(creerCase));
}

function creerCase(jour) {
  const disponible = estDisponible(jour);
  // Une case pas encore disponible s'affiche toujours verrouillée,
  // même si elle a été ouverte en mode aperçu.
  const vue = disponible && Boolean(casesVues[jour]);

  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.className = "door";
  bouton.classList.toggle("locked", !disponible);
  bouton.classList.toggle("opened", vue);
  bouton.setAttribute("aria-label", `Case ${jour}`);

  let symbole = "";
  if (vue) symbole = iconeDuJour(jour);
  else if (!disponible) symbole = verrou.symbole;
  bouton.innerHTML = symbole ? `${jour}<small>${symbole}</small>` : `${jour}`;

  bouton.addEventListener("click", () => ouvrirCase(jour, bouton));
  return bouton;
}

function secouer(element) {
  element.classList.remove("shake");
  void element.offsetWidth; // force le navigateur à relancer l'animation
  element.classList.add("shake");
}

/* ---------- Carte ---------- */

function ouvrirCase(jour, bouton) {
  if (!estDisponible(jour)) {
    secouer(bouton);
    const message = estTropTotCeJour(jour) ? verrou.texteMatin : verrou.texte;
    afficherCarte(`
      <div class="emoji">${verrou.symbole}</div>
      <h2>${verrou.titre}</h2>
      <p>${avecJour(message, jour)}</p>`);
    return;
  }

  const surprise = jours[jour];
  // En mode aperçu, on regarde sans marquer la case comme ouverte.
  if (!modeApercu) {
    casesVues[jour] = true;
    sauverCasesVues();
  }

  // Bouton du bas : soit il révèle la photo du jour, soit il ouvre le lien (vidéo…).
  // Une photo et un lien ne vont pas ensemble : s'il y a une photo, elle passe en priorité.
  const libelleBouton = surprise.bouton || "Ouvrir";
  let actionHtml = "";
  if (surprise.image) {
    // La photo est chargée tout de suite mais reste cachée jusqu'au clic.
    actionHtml = `
      <figure class="card-photo" hidden>
        <img class="card-image" src="${CALENDRIER.dossierImages || ""}${surprise.image}" alt="${surprise.legende || ""}">
        ${surprise.legende ? `<figcaption>${surprise.legende}</figcaption>` : ""}
      </figure>
      <button type="button" class="btn" id="reveler">${libelleBouton}</button>`;
  } else if (surprise.lien) {
    actionHtml = `<a class="btn" href="${surprise.lien}" target="_blank" rel="noopener">${libelleBouton}</a>`;
  }

  afficherCarte(`
    <div class="emoji">${iconeDuJour(jour)}</div>
    ${libelleJour ? `<div class="day">${avecJour(libelleJour, jour)}</div>` : ""}
    <h2>${surprise.titre}</h2>
    ${surprise.texte ? `<p>${surprise.texte}</p>` : ""}
    ${surprise.jeu ? '<div class="game"></div>' : ""}
    ${actionHtml}`);

  if (surprise.image) {
    const boutonReveler = contenu.querySelector("#reveler");
    boutonReveler.addEventListener("click", () => {
      contenu.querySelector(".card-photo").hidden = false;
      boutonReveler.remove();
    });
  }

  if (surprise.jeu) {
    arreterJeu = JEUX[surprise.jeu](contenu.querySelector(".game")) || null;
  }

  dessinerGrille();
}

function afficherCarte(html) {
  contenu.innerHTML = html;
  voile.classList.add("is-open");
  boutonFermer.focus();
}

function fermerCarte() {
  if (arreterJeu) arreterJeu();
  arreterJeu = null;
  voile.classList.remove("is-open");
  contenu.innerHTML = "";
}

/* ---------- Événements ---------- */

boutonFermer.addEventListener("click", fermerCarte);

voile.addEventListener("click", (event) => {
  if (event.target === voile) fermerCarte();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") fermerCarte();
});

// Débloque la case du jour à l'heure d'ouverture sans avoir à recharger :
// toutes les minutes, et quand on revient sur la page (téléphone en veille, autre appli…).
setInterval(dessinerGrille, 60 * 1000);
document.addEventListener("visibilitychange", () => {
  if (document.visibilityState === "visible") dessinerGrille();
});

dessinerGrille();
