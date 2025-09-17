const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Load images
let dinoImg = new Image();
dinoImg.src = "asset/dino.png";

let cactusImg = new Image();
cactusImg.src = "asset/cactusa0006.png";

let bgLayer1 = new Image();
bgLayer1.src = "asset/layer-1.png";

let bgLayer2 = new Image();
bgLayer2.src = "asset/layer-2.png";

let tile = new Image();
tile.src = "asset/tile.png";

// Dino object
let dino = {
  x: 50,
  y: 200,
  width: 44,
  height: 47,
  dy: 0,
  gravity: 1.2,
  jump: false
};

let obstacles = [];
let score = 0;
let highscore = localStorage.getItem("highscore") || 0;
let gameOver = false;

// Background movement
let bgX1 = 0, bgX2 = canvas.width;

// Scoreboard
const scoreEl = document.getElementById("score");
const highscoreEl = document.getElementById("highscore");
const restartBtn = document.getElementById("restartBtn");

highscoreEl.textContent = "Highscore: " + highscore;

// Draw background layers
function drawBackground() {
  ctx.drawImage(bgLayer1, bgX1, 0, canvas.width, canvas.height);
  ctx.drawImage(bgLayer1, bgX2, 0, canvas.width, canvas.height);

  bgX1 -= 2;
  bgX2 -= 2;

  if (bgX1 <= -canvas.width) bgX1 = canvas.width;
  if (bgX2 <= -canvas.width) bgX2 = canvas.width;

  ctx.drawImage(bgLayer2, 0, 0, canvas.width, canvas.height);
}

// Draw Dino
function drawDino() {
  ctx.drawImage(dinoImg, dino.x, dino.y, dino.width, dino.height);
}

// Draw obstacles
function drawObstacles() {
  for (let obs of obstacles) {
    ctx.drawImage(cactusImg, obs.x, obs.y, obs.width, obs.height);
  }
}

// Update game
function update() {
  if (gameOver) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Background
  drawBackground();

  // Dino physics
  if (dino.jump) {
    dino.dy += dino.gravity;
    dino.y += dino.dy;
    if (dino.y >= 200) {
      dino.y = 200;
      dino.jump = false;
    }
  }
  drawDino();

  // Obstacles
  for (let i = 0; i < obstacles.length; i++) {
    let obs = obstacles[i];
    obs.x -= 6;

    // Collision check
    if (
      dino.x < obs.x + obs.width &&
      dino.x + dino.width > obs.x &&
      dino.y < obs.y + obs.height &&
      dino.y + dino.height > obs.y
    ) {
      gameOver = true;
      restartBtn.style.display = "inline-block";
      if (score > highscore) {
        highscore = score;
        localStorage.setItem("highscore", highscore);
      }
      return;
    }
  }

  // Spawn obstacle
  if (obstacles.length === 0 || obstacles[obstacles.length - 1].x < 500) {
    let obsHeight = 40;
    obstacles.push({ x: 800, y: 200, width: 30, height: obsHeight });
  }

  // Remove old obstacles
  obstacles = obstacles.filter(obs => obs.x + obs.width > 0);
  drawObstacles();

  // Score
  score++;
  scoreEl.textContent = "Score: " + score;
  highscoreEl.textContent = "Highscore: " + highscore;

  requestAnimationFrame(update);
}

// Jump event
document.addEventListener("keydown", function (e) {
  if (e.code === "Space" && dino.y === 200) {
    dino.jump = true;
    dino.dy = -18;
  }
});

// Restart button
restartBtn.addEventListener("click", () => {
  dino.y = 200;
  dino.dy = 0;
  obstacles = [];
  score = 0;
  gameOver = false;
  restartBtn.style.display = "none";
  update();
});

// Start game
update();
