const car = document.getElementById("car");
const gameArea = document.getElementById("gameArea");
const scoreBoard = document.getElementById("scoreBoard");
const restartBtn = document.getElementById("restartBtn");

let isJumping = false;
let velocity = 0;       // vận tốc nhảy/rơi
let gravity = 1;        // trọng lực
let jumpForce = 15;     // lực nhảy
let carBottom = 0;

let obstacles = [];
let score = 0;
let gameOver = false;
let speed = 6;          // tốc độ ban đầu
let speedIncrease = 0.002; // tăng dần theo thời gian

// tạo chướng ngại vật
function createObstacle() {
  if (gameOver) return;
  const obs = document.createElement("div");
  obs.classList.add("obstacle");
  obs.style.right = "-100px";
  gameArea.appendChild(obs);
  obstacles.push(obs);

  setTimeout(() => {
    if (!gameOver) createObstacle();
  }, 1500 + Math.random() * 2000);
}

// xử lý nhảy
document.addEventListener("keydown", e => {
  if (e.code === "Space" && !isJumping && !gameOver) {
    isJumping = true;
    velocity = jumpForce; // bật lên
  }
});

// vòng lặp game
function gameLoop() {
  if (gameOver) return;

  // vật lý nhảy/rơi
  if (isJumping) {
    carBottom += velocity;
    velocity -= gravity; // giảm dần vận tốc do trọng lực

    if (carBottom <= 0) {
      carBottom = 0;
      isJumping = false;
    }
    car.style.bottom = carBottom + "px";
  }

  // di chuyển chướng ngại vật
  obstacles.forEach(obs => {
    let obsRight = parseFloat(obs.style.right);
    obsRight += speed;
    obs.style.right = obsRight + "px";

    // kiểm tra va chạm
    let carRect = car.getBoundingClientRect();
    let obsRect = obs.getBoundingClientRect();

    if (
      carRect.left < obsRect.right &&
      carRect.right > obsRect.left &&
      carRect.bottom > obsRect.top
    ) {
      gameOver = true;
      alert("💥 Bạn đâm chướng ngại vật!\n🏆 Điểm của bạn: " + score);
      restartBtn.style.display = "inline-block";
    }

    // xóa chướng ngại vật khi đi qua
    if (obsRight > gameArea.clientWidth + 100) {
      obs.remove();
      obstacles.shift();
    }
  });

  // tăng điểm + tăng tốc
  score++;
  scoreBoard.innerText = "Score: " + score;

  speed += speedIncrease; // tăng dần tốc độ

  requestAnimationFrame(gameLoop);
}

function resetGame() {
  obstacles.forEach(obs => obs.remove());
  obstacles = [];
  score = 0;
  gameOver = false;
  carBottom = 0;
  car.style.bottom = "0px";
  speed = 6;
  velocity = 0;
  restartBtn.style.display = "none";
  createObstacle();
  gameLoop();
}

// bắt đầu game
createObstacle();
gameLoop();

restartBtn.addEventListener("click", resetGame);
