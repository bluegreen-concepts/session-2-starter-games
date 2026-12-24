// Memory match: how the game behaves.

const board = document.getElementById("board");
const message = document.getElementById("message");

// One picture for each pair. Change these to change the cards.
const pictures = ["🍎", "🌙", "⭐", "🌵", "🎈", "🐟"];

const cards = shuffle([...pictures, ...pictures]);
let faceUp = []; // The cards turned over on this turn.
let pairsFound = 0;

// Make the cards.
cards.forEach((picture, i) => {
  const card = document.createElement("button");
  card.dataset.picture = picture;
  card.dataset.number = i + 1;
  board.appendChild(card);
  turnDown(card);
  card.addEventListener("click", () => chooseCard(card));
});

function chooseCard(card) {
  // Ignore a third card, or a card that is already face up.
  if (faceUp.length === 2 || card.classList.contains("face-up")) return;

  turnUp(card);
  faceUp.push(card);
  if (faceUp.length < 2) return;

  const [first, second] = faceUp;
  if (first.dataset.picture === second.dataset.picture) {
    pairsFound++;
    faceUp = [];
    message.textContent = "You found a pair";
    if (pairsFound === pictures.length) {
      message.textContent = "You win!";
    }
  } else {
    message.textContent = "Not a pair";
    setTimeout(() => {
      turnDown(first);
      turnDown(second);
      faceUp = [];
    }, 900);
  }
}

function turnUp(card) {
  card.textContent = card.dataset.picture;
  card.classList.add("face-up");
  card.setAttribute("aria-label", "Card " + card.dataset.number + ", " + card.dataset.picture);
}

function turnDown(card) {
  card.textContent = "?";
  card.classList.remove("face-up");
  card.setAttribute("aria-label", "Card " + card.dataset.number + ", face down");
}

function shuffle(list) {
  for (let i = list.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [list[i], list[j]] = [list[j], list[i]];
  }
  return list;
}
