/* Mini révolte : petit shoot'em up sur canvas. */

JEUX.revolte = function (zone) {
  const LARGEUR = 300;
  const HAUTEUR = 360;
  const OBJECTIF = 15;
  const COULEUR = "#a8323e";
  const LIBELLES = ["TAXE", "DÉCRET", "49.3", "RÉFORME"];

  zone.innerHTML = `
    <canvas class="game-canvas" width="${LARGEUR}" height="${HAUTEUR}"></canvas>
    <p class="status">Glisse pour bouger. Détruis ${OBJECTIF} décrets avec tes tracts.</p>`;
  const canvas = zone.querySelector("canvas");
  const ctx = canvas.getContext("2d");

  let joueurX = LARGEUR / 2;
  let tracts = [];
  let decrets = [];
  let score = 0;
  let frame = 0;
  let animation;

  const deplacer = (event) => {
    const rect = canvas.getBoundingClientRect();
    const x = ((event.clientX - rect.left) * LARGEUR) / rect.width;
    joueurX = borner(x, 15, LARGEUR - 15);
  };
  canvas.addEventListener("pointermove", deplacer);
  canvas.addEventListener("pointerdown", deplacer);

  const boucle = () => {
    frame++;

    // Apparitions
    if (frame % 22 === 0) tracts.push({ x: joueurX, y: HAUTEUR - 25 });
    if (frame % 35 === 0) decrets.push({ x: Math.random() * 240 + 30, y: -10, texte: auHasard(LIBELLES) });

    // Déplacements
    tracts.forEach((t) => (t.y -= 5));
    decrets.forEach((d) => (d.y += 1.6));

    // Collisions
    for (const t of tracts) {
      for (const d of decrets) {
        if (Math.abs(t.x - d.x) < 32 && Math.abs(t.y - d.y) < 14) {
          t.y = -99;
          d.y = 999;
          score++;
        }
      }
    }
    tracts = tracts.filter((t) => t.y > 0);
    decrets = decrets.filter((d) => d.y < HAUTEUR);

    // Dessin
    ctx.clearRect(0, 0, LARGEUR, HAUTEUR);
    ctx.textAlign = "center";

    ctx.font = "18px serif";
    tracts.forEach((t) => ctx.fillText("📄", t.x, t.y));

    for (const d of decrets) {
      ctx.fillStyle = COULEUR;
      ctx.fillRect(d.x - 30, d.y - 12, 60, 22);
      ctx.fillStyle = "#fff";
      ctx.font = "bold 12px sans-serif";
      ctx.fillText(d.texte, d.x, d.y + 4);
    }

    ctx.font = "28px serif";
    ctx.fillText("🏳️‍🌈", joueurX, HAUTEUR - 5);

    ctx.fillStyle = COULEUR;
    ctx.font = "bold 13px sans-serif";
    ctx.fillText(`Décrets détruits : ${Math.min(score, OBJECTIF)}/${OBJECTIF}`, LARGEUR / 2, 18);

    if (score >= OBJECTIF) {
      ctx.font = "bold 24px serif";
      ctx.fillText("La révolte gagne ✊", LARGEUR / 2, HAUTEUR / 2);
      return;
    }
    animation = requestAnimationFrame(boucle);
  };

  boucle();
  return () => cancelAnimationFrame(animation);
};
