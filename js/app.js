/* =========================================================
   LOGIQUE DU CALENDRIER (commune à tous les calendriers)
   Le contenu vient de l'objet CALENDRIER défini dans js/data/<prénom>.js.

   - affiche la grille des cases
   - ouvre une case seulement à partir du bon jour de décembre
   - mémorise les cases déjà ouvertes (localStorage)
   ========================================================= */

const { annee, cleStockage, libelleJour, verrou, icones, ordre, jours } = CALENDRIER;

const grille = document.getElementById("grille");
const voile = document.getElementById("voile");
const contenu = document.getElementById("carte-contenu");
const boutonFermer = document.getElementById("fermer");

/* Mode aperçu : toutes les cases ouvertes.
   Activé avec #preview dans l'URL, ou en tapant 3 fois sur le petit titre en haut. */
let modeApercu = location.hash === "#preview";
let arreterJeu = null;
const casesVues = chargerCasesVues();

/* Remplace {jour} dans un texte du fichier de contenu. */
function avecJour(modele, jour) {
  return modele.replaceAll("{jour}", jour);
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

function estDisponible(jour) {
  if (modeApercu) return true;
  const maintenant = new Date();
  const anneeActuelle = maintenant.getFullYear();
  const estDecembre = maintenant.getMonth() === 11;
  return anneeActuelle > annee || (anneeActuelle === annee && estDecembre && maintenant.getDate() >= jour);
}

/* ---------- Grille ---------- */

function dessinerGrille() {
  grille.replaceChildren(...ordre.map(creerCase));
}

function creerCase(jour) {
  const disponible = estDisponible(jour);
  const vue = Boolean(casesVues[jour]);

  const bouton = document.createElement("button");
  bouton.type = "button";
  bouton.className = "door";
  bouton.classList.toggle("locked", !disponible);
  bouton.classList.toggle("opened", vue);
  bouton.setAttribute("aria-label", `Case ${jour}`);

  let symbole = "";
  if (vue) symbole = icones[jours[jour].type];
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
    afficherCarte(`
      <div class="emoji">${verrou.symbole}</div>
      <h2>${verrou.titre}</h2>
      <p>${avecJour(verrou.texte, jour)}</p>`);
    return;
  }

  const surprise = jours[jour];
  casesVues[jour] = true;
  sauverCasesVues();

  const lienHtml = surprise.lien
    ? `<a class="btn" href="${surprise.lien}" target="_blank" rel="noopener">${surprise.bouton || "Ouvrir"}</a>`
    : "";

  afficherCarte(`
    <div class="emoji">${icones[surprise.type]}</div>
    <div class="day">${avecJour(libelleJour, jour)}</div>
    <h2>${surprise.titre}</h2>
    <p>${surprise.texte}</p>
    ${surprise.jeu ? '<div class="game"></div>' : ""}
    ${lienHtml}`);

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

// Easter egg : 3 taps rapides sur le petit titre en haut basculent le mode aperçu.
let taps = 0;
let tapsTimer;
document.getElementById("kicker").addEventListener("click", () => {
  taps++;
  clearTimeout(tapsTimer);
  tapsTimer = setTimeout(() => (taps = 0), 800);
  if (taps >= 3) {
    taps = 0;
    modeApercu = !modeApercu;
    dessinerGrille();
  }
});

dessinerGrille();
