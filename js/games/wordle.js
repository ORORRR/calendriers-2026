/* Wordle : trouver un mot de 5 lettres en 6 essais. */

JEUX.wordle = function (zone) {
  const SOLUTION = "AMOUR";
  const ESSAIS_MAX = 6;

  zone.innerHTML = `
    <div class="wordle-grid"></div>
    <form class="wordle-form">
      <input maxlength="5" placeholder="Ton mot" autocomplete="off" aria-label="Ton mot">
      <button class="btn">OK</button>
    </form>
    <p class="status"></p>`;
  const grille = zone.querySelector(".wordle-grid");
  const formulaire = zone.querySelector("form");
  const champ = zone.querySelector("input");
  const statut = zone.querySelector(".status");

  let essais = 0;
  let fini = false;

  formulaire.addEventListener("submit", (event) => {
    event.preventDefault();
    if (fini) return;

    // Retire accents et caractères non alphabétiques : "élan" → "ELAN"
    const mot = champ.value.normalize("NFD").replace(/[^A-Za-z]/g, "").toUpperCase();
    if (mot.length !== 5) {
      statut.textContent = "Il faut 5 lettres.";
      return;
    }

    const resultats = evaluer(mot, SOLUTION);
    const ligne = document.createElement("div");
    ligne.className = "wordle-row";
    ligne.innerHTML = [...mot].map((lettre, i) => `<b class="${resultats[i]}">${lettre}</b>`).join("");
    grille.appendChild(ligne);

    essais++;
    champ.value = "";

    if (mot === SOLUTION) {
      fini = true;
      statut.textContent = "Trouvé ♥";
    } else if (essais >= ESSAIS_MAX) {
      fini = true;
      statut.textContent = `C’était ${SOLUTION}.`;
    } else {
      statut.textContent = "";
    }
  });

  /* Pour chaque lettre : "correct" (bien placée), "present" (mal placée) ou "absent". */
  function evaluer(essai, solution) {
    const restantes = [...solution];
    const resultats = Array(solution.length).fill("absent");

    for (let i = 0; i < essai.length; i++) {
      if (essai[i] === solution[i]) {
        resultats[i] = "correct";
        restantes[i] = null;
      }
    }
    for (let i = 0; i < essai.length; i++) {
      if (resultats[i] !== "absent") continue;
      const position = restantes.indexOf(essai[i]);
      if (position > -1) {
        resultats[i] = "present";
        restantes[position] = null;
      }
    }
    return resultats;
  }
};
