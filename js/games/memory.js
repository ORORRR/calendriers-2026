/* Memory : retrouver les couples (liste dans memory-couples.js).

   Les cartes sont petites pour tenir à 16 sur un écran de téléphone.
   Quand on en retourne une, elle s'affiche un instant en grand
   (« loupe »), puis reprend sa place. Un couple trouvé s'affiche
   en grand côte à côte. Toucher la loupe la referme plus vite. */

JEUX.memory = function (zone) {
  const PAIRES_PAR_PARTIE = 8; // 16 cartes → grille 4 × 4
  const DOSSIER_PHOTOS = "img/memory/";
  const DUREE_LOUPE = 1100;        // une carte en grand (ms)
  const DUREE_LOUPE_COUPLE = 1900; // un couple trouvé en grand (ms)
  const PAUSE_AVANT_CACHER = 600;  // les 2 cartes restent visibles avant de se recacher
  const moinsDeMouvement = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const couples = melanger([...COUPLES_MEMORY]).slice(0, PAIRES_PAR_PARTIE);
  const cartes = melanger(
    couples.flatMap((couple, id) => [
      { id, ...couple.a, couple },
      { id, ...couple.b, couple },
    ])
  );

  zone.innerHTML = `
    <div class="memory-zone">
      <div class="memory"></div>
      <div class="memory-loupe" hidden></div>
    </div>
    <p class="status memory-status">Touche une carte pour commencer.</p>`;
  const plateau = zone.querySelector(".memory");
  const loupe = zone.querySelector(".memory-loupe");
  const statut = zone.querySelector(".status");

  let retournee = null; // 1re carte retournée, en attente de la 2e
  let paires = 0;
  let essais = 0;
  let bloque = false;

  for (const carte of cartes) {
    const bouton = creerCarte(carte);
    bouton.addEventListener("click", () => jouer(bouton, carte));
    plateau.appendChild(bouton);
  }

  async function jouer(bouton, carte) {
    if (bloque || bouton.classList.contains("up")) return;
    bloque = true;

    montrer(bouton, carte);
    statut.textContent = `${carte.nom} · ${carte.couple.oeuvre}`;

    // 1re carte : on la montre en grand, puis on attend la 2e
    if (!retournee) {
      retournee = { bouton, carte };
      await afficherLoupe([{ bouton, carte }], DUREE_LOUPE);
      bloque = false;
      return;
    }

    // 2e carte
    const premiere = retournee;
    retournee = null;
    essais++;

    if (premiere.carte.id === carte.id) {
      paires++;
      premiere.bouton.classList.add("found");
      bouton.classList.add("found");
      const { a, b, oeuvre } = carte.couple;
      statut.textContent = `♥ ${a.nom} & ${b.nom} — ${oeuvre}`;
      await afficherLoupe([premiere, { bouton, carte }], DUREE_LOUPE_COUPLE, oeuvre);
      if (paires === couples.length) terminer();
    } else {
      await afficherLoupe([{ bouton, carte }], DUREE_LOUPE);
      await attendre(PAUSE_AVANT_CACHER);
      cacher(premiere.bouton);
      cacher(bouton);
    }

    bloque = false;
  }

  function montrer(bouton, carte) {
    bouton.classList.add("up");
    bouton.setAttribute("aria-label", `${carte.nom} (${carte.couple.oeuvre})`);
  }

  function cacher(bouton) {
    bouton.classList.remove("up");
    bouton.setAttribute("aria-label", "Carte cachée");
  }

  function terminer() {
    statut.textContent = `Bravo, ${essais} essais ♥`;
    const rejouer = document.createElement("button");
    rejouer.type = "button";
    rejouer.className = "btn memory-replay";
    rejouer.textContent = "Rejouer";
    rejouer.addEventListener("click", () => JEUX.memory(zone));
    zone.appendChild(rejouer);
  }

  /* ---------- Loupe : la carte grandit depuis sa place, puis y retourne ---------- */

  async function afficherLoupe(elements, duree, titre = "") {
    loupe.innerHTML = `
      <div class="memory-loupe-cartes">
        ${elements.map(({ carte }) => faceHtml(carte, "memory-loupe-carte")).join("")}
      </div>
      <p class="memory-loupe-titre">${titre ? `♥ ${titre}` : elements[0].carte.couple.oeuvre}</p>`;
    loupe.hidden = false;

    const grandes = [...loupe.querySelectorAll(".memory-loupe-carte")];
    const trajets = grandes.map((grande, i) => trajetDepuis(elements[i].bouton, grande));

    await Promise.all([
      animer(loupe, [{ opacity: 0 }, { opacity: 1 }], 220),
      ...grandes.map((grande, i) => animer(grande, [trajets[i], { transform: "none" }], 280)),
    ]);

    await attendreOuToucher(duree);

    await Promise.all([
      animer(loupe, [{ opacity: 1 }, { opacity: 0 }], 240),
      ...grandes.map((grande, i) => animer(grande, [{ transform: "none" }, trajets[i]], 240)),
    ]);

    loupe.hidden = true;
    loupe.getAnimations().forEach((animation) => animation.cancel());
    loupe.innerHTML = "";
  }

  // Transformation qui place la grande carte exactement sur la petite
  function trajetDepuis(petite, grande) {
    const p = petite.getBoundingClientRect();
    const g = grande.getBoundingClientRect();
    const dx = p.left - g.left;
    const dy = p.top - g.top;
    return { transform: `translate(${dx}px, ${dy}px) scale(${p.width / g.width}, ${p.height / g.height})` };
  }

  // On attend avec un minuteur plutôt que la fin de l'animation :
  // le jeu ne reste jamais bloqué, même si le navigateur met l'animation en pause.
  function animer(element, images, duree) {
    if (moinsDeMouvement) {
      // Pas de déplacement : on garde seulement le fondu
      if (images[0].transform) return Promise.resolve();
      duree = 150;
    }
    element.animate(images, { duration: duree, easing: "ease-out", fill: "forwards" });
    return attendre(duree);
  }

  // Se termine après la durée, ou plus tôt si on touche la loupe
  function attendreOuToucher(duree) {
    return new Promise((fin) => {
      const finir = () => {
        clearTimeout(minuteur);
        loupe.removeEventListener("click", finir);
        fin();
      };
      const minuteur = setTimeout(finir, duree);
      loupe.addEventListener("click", finir);
    });
  }

  function attendre(duree) {
    return new Promise((fin) => setTimeout(fin, duree));
  }

  /* ---------- Cartes ---------- */

  function faceHtml(carte, classe) {
    const visuel = carte.photoManquante
      ? `<span class="memory-placeholder">${carte.nom.charAt(0)}</span>`
      : `<img src="${DOSSIER_PHOTOS}${carte.photo}" alt="" loading="eager">`;
    return `
      <span class="${classe}">
        ${visuel}
        <span class="memory-name">${carte.nom}</span>
      </span>`;
  }

  /* Carte = dos (cœur) + face (photo + prénom), qui pivote au retournement.
     Les photos se chargent dès le début pour être prêtes. */
  function creerCarte(carte) {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.className = "memory-card";
    bouton.setAttribute("aria-label", "Carte cachée");
    bouton.innerHTML = `
      <span class="memory-inner">
        <span class="memory-back" aria-hidden="true">💗</span>
        ${faceHtml(carte, "memory-front")}
      </span>`;

    // Photo absente → initiale à la place (et on retient l'info pour la loupe)
    const image = bouton.querySelector("img");
    image.addEventListener("error", () => {
      carte.photoManquante = true;
      const initiale = document.createElement("span");
      initiale.className = "memory-placeholder";
      initiale.textContent = carte.nom.charAt(0);
      image.replaceWith(initiale);
    });

    return bouton;
  }
};
