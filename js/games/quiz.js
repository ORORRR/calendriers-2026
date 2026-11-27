/* Quiz : quelques questions, résultat garanti. */

JEUX.quiz = function (zone) {
  const QUESTIONS = [
    ["Ton animal préféré ?", ["Un chat", "Un autre chat", "Un chat, encore"]],
    ["Un dimanche parfait ?", ["Grasse matinée", "Balade", "Série en boucle"]],
    ["Ta boisson chaude ?", ["Café", "Chocolat", "Thé"]],
    ["Un film de Noël ?", ["Un classique", "Un nanar", "Aucun"]],
    ["Dernière question : qui te fait craquer ?", ["Une femme", "Une femme", "Une femme (obligé)"]],
  ];

  let index = 0;

  const afficher = () => {
    if (index === QUESTIONS.length) {
      zone.innerHTML = `
        <div class="emoji">🏳️‍🌈</div>
        <h2>Résultat</h2>
        <p><b>Tu es lesbienne à 100 %.</b><br>Aucune erreur possible.</p>`;
      return;
    }

    const [question, reponses] = QUESTIONS[index];
    zone.innerHTML =
      `<p><b>${question}</b></p>` +
      reponses.map((r) => `<button type="button" class="btn quiz-option">${r}</button>`).join("");

    zone.querySelectorAll(".quiz-option").forEach((bouton) =>
      bouton.addEventListener("click", () => {
        index++;
        afficher();
      })
    );
  };

  afficher();
};
