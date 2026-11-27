/* =========================================================
   DÉCOR (commun à tous les calendriers)
   - fond : halos lumineux qui flottent + étoiles qui scintillent
   - guirlande lumineuse en haut de la page
   Styles dans css/style.css, couleurs dans le thème.
   ========================================================= */

const hasard = (min, max) => min + Math.random() * (max - min);

/* ---------- Fond ---------- */

function creerFond() {
  const NB_HALOS = 7;
  const NB_ETOILES = 22; // limité pour rester fluide sur téléphone

  const ciel = document.createElement("div");
  ciel.className = "sky";
  ciel.setAttribute("aria-hidden", "true");

  for (let i = 0; i < NB_HALOS; i++) {
    const halo = document.createElement("span");
    halo.className = i % 2 ? "orb alt" : "orb";
    const taille = hasard(90, 220);

    // Position du centre du halo, en % de l'écran.
    // Dans la moitié haute (zone du titre), les halos restent sur les côtés.
    const centreY = hasard(-5, 95);
    const aGauche = i % 2 === 0;
    const centreX = centreY < 50
      ? (aGauche ? hasard(-8, 12) : hasard(88, 108))
      : hasard(0, 100);

    Object.assign(halo.style, {
      width: `${taille}px`,
      height: `${taille}px`,
      left: `calc(${centreX}% - ${taille / 2}px)`,
      top: `calc(${centreY}% - ${taille / 2}px)`,
      animationDuration: `${hasard(12, 22)}s`,
      animationDelay: `-${hasard(0, 20)}s`, // négatif : déjà en mouvement au chargement
    });
    // Dérive vers l'extérieur de l'écran, jamais vers le centre
    halo.style.setProperty("--dx", centreX < 50 ? "-24px" : "24px");
    ciel.appendChild(halo);
  }

  for (let i = 0; i < NB_ETOILES; i++) {
    const etoile = document.createElement("span");
    etoile.className = i % 3 ? "glint" : "glint alt";
    etoile.textContent = "✦";
    Object.assign(etoile.style, {
      fontSize: `${hasard(8, 22)}px`,
      left: `${hasard(2, 96)}%`,
      top: `${hasard(2, 96)}%`,
      animationDuration: `${hasard(2.5, 5.5)}s`,
      animationDelay: `-${hasard(0, 5)}s`,
    });
    ciel.appendChild(etoile);
  }

  document.body.prepend(ciel);
}

/* ---------- Guirlande ---------- */

/* Un fil qui ondule (SVG) avec une ampoule au creux de chaque vague.
   Redessinée si la largeur de l'écran change (rotation du téléphone). */
function dessinerGuirlande(guirlande) {
  const ECART = 38;       // distance approximative entre deux ampoules (px)
  const HAUT_FIL = 4;     // hauteur des points d'accroche
  const CREUX_FIL = 18;   // point de contrôle de la courbe (le fil descend à mi-chemin)
  const HAUT_AMPOULE = (HAUT_FIL + CREUX_FIL) / 2 + 2; // juste sous le fil

  const largeur = guirlande.clientWidth;
  const nombre = Math.max(4, Math.round(largeur / ECART));
  const pas = largeur / nombre;

  let chemin = `M 0 ${HAUT_FIL}`;
  let ampoules = "";
  for (let i = 0; i < nombre; i++) {
    const milieu = i * pas + pas / 2;
    chemin += ` Q ${milieu} ${CREUX_FIL} ${(i + 1) * pas} ${HAUT_FIL}`;
    // Délais décalés : les ampoules s'allument en vague et se balancent chacune à son rythme
    ampoules += `<span class="bulb${i % 2 ? " alt" : ""}" style="left:${milieu}px; top:${HAUT_AMPOULE}px; animation-delay:${-i * 0.25}s, ${-hasard(0, 3)}s"></span>`;
  }

  guirlande.innerHTML = `
    <svg width="${largeur}" height="30" viewBox="0 0 ${largeur} 30" aria-hidden="true"><path d="${chemin}"/></svg>
    ${ampoules}`;
}

function creerGuirlande() {
  const guirlande = document.querySelector(".lights");
  if (!guirlande) return;

  let derniereLargeur = 0;
  let minuteur;
  const redessiner = () => {
    // Sur mobile, "resize" se déclenche aussi quand la barre d'adresse se cache : on ignore.
    if (guirlande.clientWidth === derniereLargeur) return;
    derniereLargeur = guirlande.clientWidth;
    dessinerGuirlande(guirlande);
  };

  redessiner();
  window.addEventListener("resize", () => {
    clearTimeout(minuteur);
    minuteur = setTimeout(redessiner, 150);
  });
}

creerFond();
creerGuirlande();
