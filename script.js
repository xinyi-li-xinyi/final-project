const factButton = document.querySelector("#fact-button");
const factText = document.querySelector("#fact-text");
const modeButton = document.querySelector("#mode-button");

const labSkillsButton = document.querySelector("#lab-skills-button");
const labSkillsContent = document.querySelector("#lab-skills-content");

const beyondButton = document.querySelector("#beyond-button");
const beyondContent = document.querySelector("#beyond-content");

const cards = document.querySelectorAll(".card, .cat-card");

const facts = [
  "I was born in Madrid and grew up traveling between Madrid and Beijing.",
  "I speak Spanish, English, and Chinese, and I am currently learning Japanese out of interest.",
  "I am interested in molecular biology, genetics, human genomics, and personalized medicine.",
  "I play volleyball every weekend in New York with local friends.",
  "I have played piano for 12 years.",
  "I enjoy horseback riding because it helps me relax and relieve stress.",
  "I value accuracy, responsibility, patience, and communication in my work."
];

function showFact() {
  const randomNumber = Math.floor(Math.random() * facts.length);
  factText.textContent = facts[randomNumber];
}

function changeMode() {
  document.body.classList.toggle("night-mode");
}

function floatCard() {
  this.classList.add("float-card");
}

function stopFloatCard() {
  this.classList.remove("float-card");
}

function toggleLabSkills() {
  labSkillsContent.classList.toggle("hidden-section");

  if (labSkillsContent.classList.contains("hidden-section")) {
    labSkillsButton.textContent = "Show More";
  } else {
    labSkillsButton.textContent = "Show Less";
  }
}

function toggleBeyond() {
  beyondContent.classList.toggle("hidden-section");

  if (beyondContent.classList.contains("hidden-section")) {
    beyondButton.textContent = "Show More";
  } else {
    beyondButton.textContent = "Show Less";
  }
}

if (factButton) {
  factButton.addEventListener("click", showFact);
}

if (modeButton) {
  modeButton.addEventListener("click", changeMode);
}

if (labSkillsButton) {
  labSkillsButton.addEventListener("click", toggleLabSkills);
}

if (beyondButton) {
  beyondButton.addEventListener("click", toggleBeyond);
}

for (let i = 0; i < cards.length; i++) {
  cards[i].addEventListener("mouseover", floatCard);
  cards[i].addEventListener("mouseout", stopFloatCard);
}