/* Attrape-les : taper sur les symboles qui apparaissent, en 20 secondes. */

JEUX.attrape = function (zone) {
  const DUREE = 20;
  const SYMBOLES = ["💗", "❄️", "💗", "✨"];

  zone.innerHTML = `<p class="status"></p><div class="arena"></div>`;
  const statut = zone.querySelector(".status");
  const arene = zone.querySelector(".arena");

  let score = 0;
  let reste = DUREE;
  const majStatut = () => {
    statut.textContent = `Score : ${score} · ${reste} s`;
  };
  majStatut();

  const apparition = setInterval(() => {
    const cible = document.createElement("span");
    cible.textContent = auHasard(SYMBOLES);
    cible.style.left = `${Math.random() * 85}%`;
    cible.style.top = `${Math.random() * 80}%`;
    cible.addEventListener("pointerdown", () => {
      score++;
      cible.remove();
      majStatut();
    });
    arene.appendChild(cible);
    setTimeout(() => cible.remove(), 1100);
  }, 450);

  const chrono = setInterval(() => {
    reste--;
    majStatut();
    if (reste <= 0) {
      arreter();
      arene.innerHTML = `<p class="arena-end">Score final : ${score} ♥</p>`;
    }
  }, 1000);

  const arreter = () => {
    clearInterval(apparition);
    clearInterval(chrono);
  };
  return arreter;
};
