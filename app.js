const MEDICINE_PAGE_URL = "https://www.alpsagnak.com/about-5";

const animals = [
  {
    name: "Frog",
    symbol: "🐸",
    image: "assets/frog-symbol.png",
    accent: "#22331f",
    element: "water",
    keywords: ["cleansing", "release", "renewal"],
    meaning: "Frog medicine invites you to rinse away what has become heavy. Return to your emotional flow through rest, tears, laughter, water, or one honest breath.",
    prompt: "What needs to be washed out of your field before you take the next step?"
  },
  {
    name: "Spider",
    symbol: "✶",
    element: "earth",
    keywords: ["creation", "pattern", "choice"],
    meaning: "Spider medicine reminds you that your choices, words, dreams, and actions become the web around you. Create with care and notice the pattern you keep weaving.",
    prompt: "Which thread in your life deserves more intention right now?"
  },
  {
    name: "Piranha",
    symbol: "◆",
    element: "water",
    keywords: ["focus", "boundaries", "instinct"],
    meaning: "Piranha medicine is sharp focus and survival instinct. Notice where your energy is being consumed and where stronger boundaries would protect your power.",
    prompt: "Where are you giving away attention that needs to come back to you?"
  },
  {
    name: "Owl",
    symbol: "◐",
    element: "air",
    keywords: ["intuition", "truth", "night sight"],
    meaning: "Owl medicine sees what is hidden. It asks you to trust your inner knowing, listen carefully, and look beneath the surface before you answer.",
    prompt: "What truth is easier to sense than to explain?"
  },
  {
    name: "Horse",
    symbol: "♞",
    element: "fire",
    keywords: ["freedom", "movement", "power"],
    meaning: "Horse medicine carries freedom, movement, and personal power. It asks you to move forward with strength while giving your spirit enough room to run.",
    prompt: "Where would more spaciousness change the way you move?"
  },
  {
    name: "Lion",
    symbol: "☼",
    element: "fire",
    keywords: ["courage", "heart", "leadership"],
    meaning: "Lion medicine asks you to stand tall, protect what matters, and lead from a steady heart. Strength does not require you to abandon softness.",
    prompt: "What would courageous tenderness look like today?"
  },
  {
    name: "Dragonfly",
    symbol: "✣",
    element: "air",
    keywords: ["change", "light", "illusion"],
    meaning: "Dragonfly medicine brings transformation and light. It asks you to let yourself shift, shimmer, and stop mistaking the old version of you for the whole story.",
    prompt: "What identity are you ready to let become lighter?"
  },
  {
    name: "Fox",
    symbol: "◇",
    element: "earth",
    keywords: ["adaptability", "cleverness", "timing"],
    meaning: "Fox medicine moves quietly and notices everything. Trust your instincts, stay flexible, and find the graceful way around an obstacle.",
    prompt: "Where would subtlety work better than force?"
  },
  {
    name: "Blue Heron",
    symbol: "⌁",
    element: "water",
    keywords: ["reflection", "independence", "rhythm"],
    meaning: "Blue Heron medicine asks you to stand in your own waters and listen to your inner rhythm. You do not need to move like everyone else to belong.",
    prompt: "Which part of you wants permission to move in its own rhythm?"
  },
  {
    name: "Butterfly",
    symbol: "✦",
    element: "air",
    keywords: ["beauty", "becoming", "transition"],
    meaning: "Butterfly medicine reminds you that transformation can be delicate and powerful at the same time. You are allowed to outgrow old forms.",
    prompt: "What change is already happening, even if it still feels tender?"
  },
  {
    name: "Jaguar",
    symbol: "●",
    element: "shadow",
    keywords: ["mystery", "protection", "sacred power"],
    meaning: "Jaguar medicine moves through shadow with confidence. It asks you to honor your instincts and protect the sacred parts of yourself.",
    prompt: "What boundary would help you protect what is sacred?"
  },
  {
    name: "Snake",
    symbol: "∞",
    element: "shadow",
    keywords: ["healing", "rebirth", "life force"],
    meaning: "Snake medicine sheds what no longer fits. Release the old layer and trust the intelligence of your transformation.",
    prompt: "What old layer are you complete with now?"
  }
];

const state = {
  currentAnimal: null
};

const card = document.querySelector("#animal-card");
const cardArt = document.querySelector("#card-art");
const elementLabel = document.querySelector("#element-label");
const animalName = document.querySelector("#animal-name");
const animalMeaning = document.querySelector("#animal-meaning");
const keywords = document.querySelector("#keywords");
const medicineLink = document.querySelector("#medicine-link");
const refreshButton = document.querySelector("#refresh-button");
const deckGrid = document.querySelector("#deck-grid");

function pickAnimal() {
  const available = animals.filter((animal) => animal.name !== state.currentAnimal?.name);
  return available[Math.floor(Math.random() * available.length)];
}

function renderAnimal(animal) {
  state.currentAnimal = animal;
  card.className = `animal-card is-drawn ${animal.element}`;
  card.removeAttribute("role");
  card.removeAttribute("tabindex");
  card.removeAttribute("aria-label");
  cardArt.innerHTML = animal.image ? `<img class="animal-symbol-image" src="${animal.image}" alt="">` : animal.symbol;
  cardArt.style.setProperty("--accent", animal.accent || getElementColor(animal.element));
  elementLabel.textContent = animal.element;
  animalName.textContent = animal.name;
  animalMeaning.textContent = animal.meaning;
  keywords.innerHTML = animal.keywords.map((keyword) => `<span class="keyword">${keyword}</span>`).join("");
  medicineLink.href = getAnimalUrl(animal);
  medicineLink.classList.remove("is-hidden");
}

function renderDeck() {
  deckGrid.innerHTML = animals.map((animal) => `
    <div class="deck-chip" data-element="${animal.element}" style="--accent: ${animal.accent || getElementColor(animal.element)}" title="${animal.name}">
      ${animal.image ? `<img class="deck-symbol-image" src="${animal.image}" alt="">` : animal.symbol}
      <span>${animal.name}</span>
    </div>
  `).join("");
}

function getElementColor(element) {
  const colors = {
    earth: "#47654b",
    water: "#406d86",
    fire: "#a95737",
    air: "#8b7a42",
    shadow: "#7d3555"
  };

  return colors[element] || colors.earth;
}

function getAnimalUrl(animal) {
  return MEDICINE_PAGE_URL;
}

function drawOnce() {
  if (state.currentAnimal) return;
  renderAnimal(pickAnimal());
}

card.addEventListener("click", drawOnce);
card.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    drawOnce();
  }
});
refreshButton.addEventListener("click", () => window.location.reload());

renderDeck();
