// Tic-tac-toe: how the game behaves.

const board = document.getElementById("board");
const message = document.getElementById("message");

// The board has 9 squares, numbered 0 to 8, left to right and top to bottom.
const winningLines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
  [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
  [0, 4, 8], [2, 4, 6],            // diagonals
];

let player = "X";
let gameOver = false;
const squares = [];

// Make the 9 squares.
for (let i = 0; i < 9; i++) {
  const square = document.createElement("button");
  square.setAttribute("aria-label", "Square " + (i + 1) + ", empty");
  square.addEventListener("click", () => takeTurn(i));
  board.appendChild(square);
  squares.push(square);
}

function takeTurn(i) {
  if (gameOver || squares[i].textContent !== "") return;

  squares[i].textContent = player;
  squares[i].setAttribute("aria-label", "Square " + (i + 1) + ", " + player);

  if (hasWon()) {
    message.textContent = player + " wins!";
    gameOver = true;
    return;
  }

  if (squares.every((square) => square.textContent !== "")) {
    message.textContent = "It's a draw";
    gameOver = true;
    return;
  }

  player = player === "X" ? "O" : "X";
  message.textContent = player + "'s turn";
}

function hasWon() {
  return winningLines.some((line) =>
    line.every((i) => squares[i].textContent === player)
  );
}
