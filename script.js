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

  function runGame() {
    if (!gameStarted) {
      gameStarted = true;
      drawFoodAndSnake();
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
