/* =========================================================
   MEMORY — liste des couples.
   À chaque partie, quelques couples sont tirés au hasard ici
   (nombre réglé par PAIRES_PAR_PARTIE dans memory.js).

   Photos : à déposer dans  img/memory/  avec le nom indiqué.
   Format conseillé : carré ou portrait, ~300px, .jpg.
   Si une photo manque, la carte affiche l'initiale à la place.
   ========================================================= */

const COUPLES_MEMORY = [
  // Films
  // { oeuvre: "Portrait de la jeune fille en feu", a: { nom: "Marianne", photo: "marianne.jpg" }, b: { nom: "Héloïse", photo: "heloise.jpg" } },
  { oeuvre: "Carol", a: { nom: "Carol", photo: "carol.jpg" }, b: { nom: "Thérèse", photo: "therese.jpg" } },
  { oeuvre: "La Vie d’Adèle", a: { nom: "Adèle", photo: "adele.jpg" }, b: { nom: "Emma", photo: "emma.jpg" } },
  // { oeuvre: "Mademoiselle", a: { nom: "Sook-hee", photo: "sook-hee.jpg" }, b: { nom: "Hideko", photo: "hideko.jpg" } },
  // { oeuvre: "Happiest Season", a: { nom: "Abby", photo: "abby.jpg" }, b: { nom: "Harper", photo: "harper.jpg" } },
  { oeuvre: "But I’m a Cheerleader", a: { nom: "Megan", photo: "megan.jpg" }, b: { nom: "Graham", photo: "graham.jpg" } },
  // { oeuvre: "Bound", a: { nom: "Corky", photo: "corky.jpg" }, b: { nom: "Violet", photo: "violet.jpg" } },
  // { oeuvre: "Imagine Me & You", a: { nom: "Rachel", photo: "rachel.jpg" }, b: { nom: "Luce", photo: "luce.jpg" } },
  // { oeuvre: "Ammonite", a: { nom: "Mary", photo: "mary.jpg" }, b: { nom: "Charlotte", photo: "charlotte.jpg" } },
  // { oeuvre: "Désobéissance", a: { nom: "Ronit", photo: "ronit.jpg" }, b: { nom: "Esti", photo: "esti.jpg" } },

  // Séries
  { oeuvre: "Glee", a: { nom: "Santana", photo: "santana.jpg" }, b: { nom: "Brittany", photo: "brittany.jpg" } },
  // { oeuvre: "Wynonna Earp", a: { nom: "Waverly", photo: "waverly.jpg" }, b: { nom: "Nicole", photo: "nicole.jpg" } },
  { oeuvre: "Killing Eve", a: { nom: "Villanelle", photo: "villanelle.jpg" }, b: { nom: "Eve", photo: "eve.jpg" } },
  { oeuvre: "Orange Is the New Black", a: { nom: "Piper", photo: "piper.jpg" }, b: { nom: "Alex", photo: "alex.jpg" } },
  { oeuvre: "The L Word", a: { nom: "Bette", photo: "bette.jpg" }, b: { nom: "Tina", photo: "tina.jpg" } },
  // { oeuvre: "Buffy contre les vampires", a: { nom: "Willow", photo: "willow.jpg" }, b: { nom: "Tara", photo: "tara-buffy.jpg" } },
  // { oeuvre: "The 100", a: { nom: "Clarke", photo: "clarke.jpg" }, b: { nom: "Lexa", photo: "lexa.jpg" } },
  { oeuvre: "Grey’s Anatomy", a: { nom: "Callie", photo: "callie.jpg" }, b: { nom: "Arizona", photo: "arizona.jpg" } },
  // { oeuvre: "Gentleman Jack", a: { nom: "Anne Lister", photo: "anne-lister.jpg" }, b: { nom: "Ann Walker", photo: "ann-walker.jpg" } },
  { oeuvre: "The Haunting of Bly Manor", a: { nom: "Dani", photo: "dani.jpg" }, b: { nom: "Jamie", photo: "jamie.jpg" } },
  // { oeuvre: "Sense8", a: { nom: "Nomi", photo: "nomi.jpg" }, b: { nom: "Amanita", photo: "amanita.jpg" } },
  // { oeuvre: "The Bold Type", a: { nom: "Kat", photo: "kat.jpg" }, b: { nom: "Adena", photo: "adena.jpg" } },
  // { oeuvre: "Orphan Black", a: { nom: "Cosima", photo: "cosima.jpg" }, b: { nom: "Delphine", photo: "delphine.jpg" } },
  // { oeuvre: "Heartstopper", a: { nom: "Tara", photo: "tara-heartstopper.jpg" }, b: { nom: "Darcy", photo: "darcy.jpg" } },
  // { oeuvre: "A League of Their Own", a: { nom: "Carson", photo: "carson.jpg" }, b: { nom: "Greta", photo: "greta.jpg" } },
  // { oeuvre: "Pretty Little Liars", a: { nom: "Emily", photo: "emily.jpg" }, b: { nom: "Alison", photo: "alison.jpg" } },
  // { oeuvre: "The Last of Us", a: { nom: "Ellie", photo: "ellie.jpg" }, b: { nom: "Dina", photo: "dina.jpg" } },
  { oeuvre: "Atypical", a: { nom: "Casey", photo: "casey.jpg" }, b: { nom: "Izzie", photo: "izzie.jpg" } },

  // Animation
  // { oeuvre: "La Légende de Korra", a: { nom: "Korra", photo: "korra.jpg" }, b: { nom: "Asami", photo: "asami.jpg" } },
  // { oeuvre: "She-Ra et les princesses au pouvoir", a: { nom: "Catra", photo: "catra.jpg" }, b: { nom: "Adora", photo: "adora.jpg" } },
  // { oeuvre: "Steven Universe", a: { nom: "Ruby", photo: "ruby.jpg" }, b: { nom: "Sapphire", photo: "sapphire.jpg" } },
];
