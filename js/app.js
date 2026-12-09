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

/* Suivi des ouvertures : adresse de l'application web Google Apps Script
   (voir README, « Être prévenue quand une case est ouverte »).
   Laisser vide pour ne rien envoyer. Rien n'est envoyé en mode aperçu. */
const URL_SUIVI = "https://script.google.com/macros/s/AKfycbzgNxp-36cwYzF87rBspKVaJsSlp8J0UqrHM5A2HcmGuQtcc48-jas0Nev1x2KEmVNY/exec";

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

/* ---------- Suivi des ouvertures ---------- */

/* Envoie chaque ouverture de case au Google Sheet (une ligne par ouverture + un mail).
   En "no-cors" : on n'attend pas de réponse, et une erreur ne gêne jamais le calendrier. */
function signalerOuverture(jour, premiereFois) {
  if (!URL_SUIVI || modeApercu) return;
  try {
    fetch(URL_SUIVI, {
      method: "POST",
      mode: "no-cors",
      keepalive: true,
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ calendrier: cleStockage, jour, premiereFois, appareil: navigator.userAgent }),
    }).catch(() => {});
  } catch {
    // Navigateur trop ancien : tant pis pour le suivi.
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
  // En mode aperçu, on regarde sans marquer la case comme ouverte ni la signaler.
  if (!modeApercu) {
    signalerOuverture(jour, !casesVues[jour]);
    casesVues[jour] = true;
    sauverCasesVues();
  }

  // Bouton du bas : il révèle la (ou les) photo(s) du jour, ou les boutons de la playlist,
  // ou il ouvre le lien (vidéo…). Priorité : photo(s), puis playlist, puis lien.
  const libelleBouton = surprise.bouton || "Ouvrir";
  const boutonReveler = `<button type="button" class="btn" id="reveler">${libelleBouton}</button>`;
  let actionHtml = "";
  if (surprise.image || surprise.images) {
    // Les photos sont chargées tout de suite mais restent cachées jusqu'au clic.
    // Plusieurs photos ("images") → carrousel, avec une légende commune.
    const photos = surprise.images || [surprise.image];
    const legende = surprise.legende || "";
    const balisesImg = photos.map((photo, i) => {
      const numero = photos.length > 1 ? ` (${i + 1}/${photos.length})` : "";
      return `<img class="card-image" src="${CALENDRIER.dossierImages || ""}${photo}" alt="${legende}${numero}">`;
    });
    actionHtml = `
      <figure class="card-photo a-reveler" hidden>
        ${photos.length > 1 ? carrouselHtml(balisesImg) : balisesImg[0]}
        ${legende ? `<figcaption>${legende}</figcaption>` : ""}
      </figure>
      ${boutonReveler}`;
  } else if (surprise.playlist) {
    actionHtml = `
      <div class="card-playlist a-reveler" hidden>
        ${boutonsPlaylist(surprise.playlist)}
        ${surprise.playlist.texte ? `<p class="playlist-texte">${surprise.playlist.texte}</p>` : ""}
      </div>
      ${boutonReveler}`;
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

  const reveler = contenu.querySelector("#reveler");
  if (reveler) {
    reveler.addEventListener("click", () => {
      contenu.querySelector(".a-reveler").hidden = false;
      reveler.remove();
    });
  }

  const carrousel = contenu.querySelector(".carrousel");
  if (carrousel) activerCarrousel(carrousel);

  if (surprise.jeu) {
    arreterJeu = JEUX[surprise.jeu](contenu.querySelector(".game")) || null;
  }

  dessinerGrille();
}

/* ---------- Carrousel de photos ---------- */

/* Les photos défilent côte à côte : on glisse du doigt, ou on utilise les flèches. */
function carrouselHtml(balisesImg) {
  return `
    <div class="carrousel">
      <div class="carrousel-piste">
        ${balisesImg.map((img) => `<div class="carrousel-diapo">${img}</div>`).join("")}
      </div>
      <button type="button" class="carrousel-fleche precedente" aria-label="Photo précédente">‹</button>
      <button type="button" class="carrousel-fleche suivante" aria-label="Photo suivante">›</button>
      <div class="carrousel-points" aria-hidden="true">${balisesImg.map(() => "<span></span>").join("")}</div>
    </div>`;
}

function activerCarrousel(carrousel) {
  const piste = carrousel.querySelector(".carrousel-piste");
  const points = carrousel.querySelectorAll(".carrousel-points span");
  const precedente = carrousel.querySelector(".precedente");
  const suivante = carrousel.querySelector(".suivante");

  // Tant que les photos sont cachées, la piste n'a pas de largeur : on est sur la 1re.
  const indexActuel = () => (piste.clientWidth ? Math.round(piste.scrollLeft / piste.clientWidth) : 0);

  // Photo visée par les flèches pendant le défilement (pour enchaîner plusieurs clics rapides).
  let cible = null;

  function allerA(index) {
    cible = Math.max(0, Math.min(points.length - 1, index));
    piste.scrollTo({ left: cible * piste.clientWidth, behavior: "smooth" });
    mettreAJour();
  }

  function mettreAJour() {
    const index = cible ?? indexActuel();
    points.forEach((point, n) => point.classList.toggle("actif", n === index));
    precedente.disabled = index === 0;
    suivante.disabled = index === points.length - 1;
  }

  function auDefilement() {
    // Arrivé sur la photo visée (ou défilement au doigt) : on suit à nouveau la position réelle.
    if (cible !== null && Math.abs(piste.scrollLeft - cible * piste.clientWidth) < 2) cible = null;
    mettreAJour();
  }

  precedente.addEventListener("click", () => allerA((cible ?? indexActuel()) - 1));
  suivante.addEventListener("click", () => allerA((cible ?? indexActuel()) + 1));
  piste.addEventListener("scroll", auDefilement, { passive: true });
  piste.addEventListener("touchstart", () => { cible = null; }, { passive: true });
  mettreAJour();
}

/* ---------- Playlist (Deezer / Spotify) ---------- */

/* Logos en SVG (couleur = celle du texte du bouton). */
const LOGOS_MUSIQUE = {
  deezer: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M0 18h4.5v2.5H0zM4.875 18h4.5v2.5h-4.5zM9.75 18h4.5v2.5h-4.5zM14.625 18h4.5v2.5h-4.5zM19.5 18H24v2.5h-4.5zM4.875 14.75h4.5v2.5h-4.5zM9.75 14.75h4.5v2.5h-4.5zM14.625 14.75h4.5v2.5h-4.5zM19.5 14.75H24v2.5h-4.5zM9.75 11.5h4.5V14h-4.5zM14.625 11.5h4.5V14h-4.5zM19.5 11.5H24V14h-4.5zM14.625 8.25h4.5v2.5h-4.5zM19.5 8.25H24v2.5h-4.5zM19.5 5H24v2.5h-4.5z"/></svg>`,
  spotify: `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>`,
};

/* Un bouton par service renseigné dans "playlist" (Deezer d'abord, puis Spotify). */
function boutonsPlaylist(playlist) {
  return [
    ["deezer", "Deezer"],
    ["spotify", "Spotify"],
  ]
    .filter(([service]) => playlist[service])
    .map(([service, nom]) => `
      <a class="btn btn-musique btn-${service}" href="${playlist[service]}" target="_blank" rel="noopener">
        ${LOGOS_MUSIQUE[service]}<span>${nom}</span>
      </a>`)
    .join("");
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
