/* Memory : retrouver les couples (liste dans memory-couples.js). */

JEUX.memory = function (zone) {
  const PAIRES_PAR_PARTIE = 6; // 12 cartes → grille 4 × 3, tient sur un écran de téléphone
  const DOSSIER_PHOTOS = "img/memory/";

  const couples = melanger([...COUPLES_MEMORY]).slice(0, PAIRES_PAR_PARTIE);
  const cartes = melanger(
    couples.flatMap((couple, id) => [
      { id, ...couple.a, couple },
      { id, ...couple.b, couple },
    ])
  );

  zone.innerHTML = `
    <div class="memory"></div>
    <p class="status memory-status">Retrouve les couples.</p>`;
  const plateau = zone.querySelector(".memory");
  const statut = zone.querySelector(".status");

  let retournees = [];
  let paires = 0;
  let essais = 0;
  let bloque = false;

  for (const carte of cartes) {
    const bouton = creerCarte(carte);

    bouton.addEventListener("click", () => {
      if (bloque || bouton.classList.contains("up")) return;

      bouton.classList.add("up");
      statut.textContent = `${carte.nom} · ${carte.couple.oeuvre}`;
      retournees.push({ bouton, carte });
      if (retournees.length < 2) return;

      essais++;
      const [premiere, seconde] = retournees;
      retournees = [];

      if (premiere.carte.id === seconde.carte.id) {
        paires++;
        premiere.bouton.classList.add("found");
        seconde.bouton.classList.add("found");
        const { a, b, oeuvre } = carte.couple;
        statut.textContent = `♥ ${a.nom} & ${b.nom} — ${oeuvre}`;
        if (paires === couples.length) terminer();
      } else {
        bloque = true;
        setTimeout(() => {
          premiere.bouton.classList.remove("up");
          seconde.bouton.classList.remove("up");
          bloque = false;
        }, 1100);
      }
    });

    plateau.appendChild(bouton);
  }

  function terminer() {
    statut.textContent = `Bravo, ${essais} essais ♥`;
    const rejouer = document.createElement("button");
    rejouer.type = "button";
    rejouer.className = "btn memory-replay";
    rejouer.textContent = "Rejouer avec d’autres couples";
    rejouer.addEventListener("click", () => JEUX.memory(zone));
    zone.appendChild(rejouer);
  }

  /* Carte = dos (cœur) + face (photo + prénom). Les photos se chargent dès le début. */
  function creerCarte(carte) {
    const bouton = document.createElement("button");
    bouton.type = "button";
    bouton.className = "memory-card";
    bouton.setAttribute("aria-label", "Carte cachée");
    bouton.innerHTML = `
      <span class="memory-back" aria-hidden="true">💗</span>
      <span class="memory-front">
        <img src="${DOSSIER_PHOTOS}${carte.photo}" alt="" loading="eager">
        <span class="memory-name">${carte.nom}</span>
      </span>`;

    // Photo absente → initiale à la place
    const image = bouton.querySelector("img");
    image.addEventListener("error", () => {
      const initiale = document.createElement("span");
      initiale.className = "memory-placeholder";
      initiale.textContent = carte.nom.charAt(0);
      image.replaceWith(initiale);
    });

    return bouton;
  }
};
