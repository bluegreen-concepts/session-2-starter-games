// Snake: how the game behaves.

const board = document.getElementById("board");
const message = document.getElementById("message");

const size = 15;   // The board is 15 squares wide and 15 tall.
const speed = 180; // Time between moves, in thousandths of a second. Bigger is slower.

const moves = {
  left: { x: -1, y: 0 },
  right: { x: 1, y: 0 },
  up: { x: 0, y: -1 },
  down: { x: 0, y: 1 },
};

let snake = [{ x: 7, y: 7 }, { x: 6, y: 7 }, { x: 5, y: 7 }]; // The first one is the head.
let direction = "right";     // The way the snake last moved.
let nextDirection = "right"; // The way it will move next.
let food = { x: 11, y: 7 };
let timer = null;
let gameOver = false;

// Make the squares.
const squares = [];
for (let i = 0; i < size * size; i++) {
  const square = document.createElement("div");
  board.appendChild(square);
  squares.push(square);
}

// Listen for the arrow keys and the on-screen buttons.
document.addEventListener("keydown", (event) => {
  const keys = { ArrowLeft: "left", ArrowRight: "right", ArrowUp: "up", ArrowDown: "down" };
  if (keys[event.key]) {
    event.preventDefault(); // Stops the page from scrolling.
    turn(keys[event.key]);
  }
});
for (const button of document.querySelectorAll("#controls button")) {
  button.addEventListener("click", () => turn(button.dataset.direction));
}

function turn(newDirection) {
  if (gameOver) return;

  // The snake can't turn straight back into itself.
  const goesBack =
    moves[newDirection].x === -moves[direction].x &&
    moves[newDirection].y === -moves[direction].y;
  if (goesBack) return;

  nextDirection = newDirection;
  if (timer === null) {
    message.textContent = "Go!";
    timer = setInterval(moveSnake, speed);
  }
}

function moveSnake() {
  direction = nextDirection;
  const head = { x: snake[0].x + moves[direction].x, y: snake[0].y + moves[direction].y };
  const eating = isSame(head, food);

  // The end of the tail moves out of the way, unless the snake is growing.
  const body = eating ? snake : snake.slice(0, -1);
  const hitWall = head.x < 0 || head.y < 0 || head.x >= size || head.y >= size;
  const hitItself = body.some((part) => isSame(part, head));

  if (hitWall || hitItself) {
    endGame("Game over!");
    return;
  }

  snake = [head, ...body];

  if (eating) {
    if (snake.length === size * size) {
      draw();
      endGame("You win!");
      return;
    }
    placeFood();
  }
  draw();
}

function endGame(words) {
  message.textContent = words;
  gameOver = true;
  clearInterval(timer);
}

function placeFood() {
  do {
    food = { x: Math.floor(Math.random() * size), y: Math.floor(Math.random() * size) };
  } while (snake.some((part) => isSame(part, food)));
}

function isSame(a, b) {
  return a.x === b.x && a.y === b.y;
}

function draw() {
  squares.forEach((square, i) => {
    const here = { x: i % size, y: Math.floor(i / size) };
    square.className = "square";
    if (snake.some((part) => isSame(part, here))) square.classList.add("snake");
    else if (isSame(food, here)) square.classList.add("food");
  });
}

draw();
