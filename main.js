const basket = document.getElementById("basket");
const ball = document.getElementById("ball");
const scoreDisplay = document.getElementById("score");
const startBtn = document.getElementById("startBtn");
const stopBtn = document.getElementById("stopBtn");
const restartBtn = document.getElementById("restartBtn");

let basketX = 170;
let score = 0;
let gameWidth = 400;
let gameHeight = 500;
let fallInterval = null;
let gameRunning = false;

// move basket with keyboard
document.addEventListener("keydown", (e) => {
  if (!gameRunning) return;
  if (e.key === "ArrowLeft" && basketX > 0) {
    basketX -= 20;
  } else if (e.key === "ArrowRight" && basketX < gameWidth - 60) {
    basketX += 20;
  }
  basket.style.left = basketX + "px";
});

// ✅ move basket with mouse
document.getElementById("game").addEventListener("mousemove", (e) => {
  if (!gameRunning) return;

  // get relative position inside the game box
  const rect = e.currentTarget.getBoundingClientRect();
  let mouseX = e.clientX - rect.left;

  // center basket on mouse
  basketX = mouseX - basket.offsetWidth / 2;

  // limit movement inside game box
  if (basketX < 0) basketX = 0;
  if (basketX > gameWidth - basket.offsetWidth) basketX = gameWidth - basket.offsetWidth;

  basket.style.left = basketX + "px";
});

// drop ball
function dropBall() {
  let ballX = Math.floor(Math.random() * (gameWidth - 20));
  let ballY = 0;
  ball.style.left = ballX + "px";
  ball.style.top = ballY + "px";

  fallInterval = setInterval(() => {
    ballY += 5;
    ball.style.top = ballY + "px";

    // catch
    if (
      ballY >= gameHeight - 40 &&
      ballX + 20 > basketX &&
      ballX < basketX + 60
    ) {
      score++;
      scoreDisplay.textContent = score;
      clearInterval(fallInterval);
      if (gameRunning) dropBall();
    }

    // missed
    if (ballY > gameHeight) {
      score--;
      scoreDisplay.textContent = score;
      clearInterval(fallInterval);
      if (gameRunning) dropBall();
    }
  }, 30);
}

// start game
startBtn.addEventListener("click", () => {
  if (!gameRunning) {
    gameRunning = true;
    dropBall();
  }
});

// stop game
stopBtn.addEventListener("click", () => {
  gameRunning = false;
  clearInterval(fallInterval);
});

// restart game
restartBtn.addEventListener("click", () => {
  gameRunning = false;
  clearInterval(fallInterval);
  score = 0;
  scoreDisplay.textContent = score;
  basketX = 170;
  basket.style.left = basketX + "px";
  ball.style.top = "0px";
  ball.style.left = "50%";
});
