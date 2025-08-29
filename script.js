const board = document.getElementById("gameBoard");
const scoreDisplay = document.getElementById("score");

const rows = 20;
const cols = 20;
const speed = 200;

let snake = [{ x: 10, y: 10 }];
let food = { x: 5, y: 5 };
let dx = 0;
let dy = 0;
let score = 0;
let interval = null;

function createBoard() {
  board.innerHTML = "";

  for (let y = 0; y < rows; y++) {
    for (let x = 0; x < cols; x++) {
      const cell = document.createElement("div");
      cell.classList.add("cell");

      if (snake.some((segment) => segment.x === x && segment.y === y)) {
        cell.classList.add("snake");
      }

      if (food.x === x && food.y === y) {
        cell.classList.add("food");
      }

      board.appendChild(cell);
    }
  }
}

function moveSnake() {
  const head = { x: snake[0].x + dx, y: snake[0].y + dy };

  if (
    head.x < 0 ||
    head.x >= cols ||
    head.y < 0 ||
    head.y >= rows ||
    snake.some((segment) => segment.x === head.x && segment.y === head.y)
  ) {
    alert("Game Over!");
    resetGame();
    return;
  }

  snake.unshift(head);

  if (head.x === food.x && head.y === food.y) {
    score++;
    generateFood();
  } else {
    snake.pop();
  }

  updateScore();
  createBoard();
}

function generateFood() {
  food = {
    x: Math.floor(Math.random() * cols),
    y: Math.floor(Math.random() * rows),
  };

  if (snake.some((segment) => segment.x === food.x && segment.y === food.y)) {
    generateFood(); // retry
  }
}

function updateScore() {
  scoreDisplay.textContent = `Score: ${score}`;
}

function resetGame() {
  clearInterval(interval);
  snake = [{ x: 10, y: 10 }];
  dx = 0;
  dy = 0;
  score = 0;
  generateFood();
  updateScore();
  createBoard();
  interval = setInterval(moveSnake, speed);
}

document.addEventListener("keydown", (e) => {
  switch (e.key) {
    case "ArrowUp":
      if (dy === 0) {
        dx = 0;
        dy = -1;
      }
      break;
    case "ArrowDown":
      if (dy === 0) {
        dx = 0;
        dy = 1;
      }
      break;
    case "ArrowLeft":
      if (dx === 0) {
        dx = -1;
        dy = 0;
      }
      break;
    case "ArrowRight":
      if (dx === 0) {
        dx = 1;
        dy = 0;
      }
      break;
  }
});

// Initialize game on DOM load
window.onload = () => {
  createBoard();
  generateFood();
  updateScore();
  interval = setInterval(moveSnake, speed);
};
