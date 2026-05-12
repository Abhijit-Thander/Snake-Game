document.addEventListener("DOMContentLoaded", () => {
  let gameArena = document.querySelector("#game-arena");

  const arenaSize = 600;
  const cellSize = 20;
  let score = 0;
  let gameStarted = false;
  let food = { x: 400, y: 200 }; //{x:15*20, y:10*20} //cell cordinates -> Pixels
  let snake = [
    { x: 160, y: 200 },
    { x: 140, y: 200 },
    { x: 120, y: 200 }, // [head,body,body,tail]
  ];

  let dx = cellSize; //20
  let dy = 0;

  function updateSnake() {
    const newHead = { x: snake[0].x + dx, y: snake[0].y + dy };
    snake.unshift(newHead); // add new head to the snake

    //check collision with food
    if (newHead.x === food.x && newHead.y === food.y) {
      score += 10;
      //  TODO: MOve Food
    } else {
      snake.pop();
    }
  }

  function changeDirection(e) {
    const isGoingDown = dy === cellSize;
    const isGoingUp = dy === -cellSize;
    const isGoingRight = dx === cellSize;
    const isGoingLeft = dx === -cellSize;
    if (e.key === "ArrowUp" && !isGoingDown) {
      dx = 0;
      dy = -cellSize;
    } else if (e.key == "ArrowDown" && !isGoingUp) {
      dx = 0;
      dy = cellSize;
    } else if (e.key == "ArrowLeft" && !isGoingRight) {
      dx = -cellSize;
      dy = 0;
    } else if (e.key == "ArrowRight" && !isGoingLeft) {
      dx = cellSize;
      dy = 0;
    }
  }

  function drawDiv(x, y, classname) {
    const divElement = document.createElement("div");
    divElement.classList.add(classname);
    divElement.style.top = `${y}px `;
    divElement.style.left = `${x}px `;
    return divElement;
  }

  function drawFoodAndSnake() {
    gameArena.innerHTML = ""; //clear the game arena. wipeout everything and re draw coordinates

    snake.forEach((snakeCell) => {
      const snakeElement = drawDiv(snakeCell.x, snakeCell.y, "snake");
      gameArena.appendChild(snakeElement);
    });

    const foodElement = drawDiv(food.x, food.y, "food");
    gameArena.appendChild(foodElement);
  }

  function gameLoop() {
    setInterval(() => {
      updateSnake();
      drawFoodAndSnake();
    }, 200);
  }

  function runGame() {
    if (!gameStarted) {
      gameStarted = true;
      document.addEventListener("keydown", changeDirection);
      gameLoop(); //TODO
    }
  }

  function initiateGame() {
    const scoreBoard = document.createElement("div");
    scoreBoard.id = "score-board";

    document.body.insertBefore(scoreBoard, gameArena);

    const startButton = document.createElement("button");
    startButton.textContent = "Start Game";
    startButton.classList.add("start-button");

    startButton.addEventListener("click", () => {
      startButton.style.display = "none";

      runGame();
    });

    document.body.appendChild(startButton);
  }

  initiateGame();
});
