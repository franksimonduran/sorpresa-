const AUTO_PLAY_KEY = "autoPlayMusic";
const REDIRECT_DELAY_MS = 1200;

const stars = document.getElementById("stars");
const hearts = document.getElementById("hearts");
const hintBox = document.getElementById("hintBox");
const noBtn = document.getElementById("noBtn");
const btnArea = document.getElementById("btnArea");
const showSurpriseBtn = document.getElementById("showSurpriseBtn");
const countdownOverlay = document.getElementById("countdownOverlay");
const countdownNumber = document.getElementById("countdownNumber");
const darkTransition = document.getElementById("darkTransition");

let isMovingButton = false;

function createStars(total = 70) {
  for (let index = 0; index < total; index += 1) {
    const star = document.createElement("span");
    star.style.left = `${Math.random() * 100}%`;
    star.style.top = `${Math.random() * 100}%`;
    star.style.animationDuration = `${2 + Math.random() * 5}s`;
    star.style.animationDelay = `${Math.random() * 4}s`;
    stars.appendChild(star);
  }
}

function createHeart() {
  const heart = document.createElement("div");
  const heartOptions = ["❤", "💖", "💕", "💘"];

  heart.className = "heart";
  heart.textContent = heartOptions[Math.floor(Math.random() * heartOptions.length)];
  heart.style.left = `${Math.random() * 100}vw`;
  heart.style.animationDuration = `${5 + Math.random() * 4}s`;
  heart.style.fontSize = `${18 + Math.random() * 22}px`;

  hearts.appendChild(heart);
  window.setTimeout(() => heart.remove(), 9000);
}

function heartRain(total = 14, delay = 110) {
  for (let index = 0; index < total; index += 1) {
    window.setTimeout(createHeart, index * delay);
  }
}

function showHint() {
  hintBox.classList.add("show");
  heartRain(10, 100);
}

function moveNoButton() {
  if (window.innerWidth <= 640 || isMovingButton) return;

  isMovingButton = true;
  noBtn.style.position = "absolute";

  const areaRect = btnArea.getBoundingClientRect();
  const maxX = Math.max(0, areaRect.width - noBtn.offsetWidth - 10);
  const offsetX = Math.random() * maxX;
  const offsetY = Math.random() > 0.5 ? -60 : 60;

  noBtn.style.left = `${offsetX}px`;
  noBtn.style.top = `${offsetY}px`;

  window.setTimeout(() => {
    isMovingButton = false;
  }, 260);
}

function handleNoButton() {
  showHint();
  moveNoButton();
}

function redirectToMainPage() {
  sessionStorage.setItem(AUTO_PLAY_KEY, "true");
  window.location.href = "entrada.html";
}

function startCountdown() {
  let count = 3;

  countdownNumber.textContent = String(count);
  countdownOverlay.classList.add("show");
  heartRain(18, 80);

  const intervalId = window.setInterval(() => {
    count -= 1;

    if (count > 0) {
      countdownNumber.textContent = String(count);
      heartRain(6, 70);
      return;
    }

    window.clearInterval(intervalId);
    countdownNumber.textContent = "❤";

    window.setTimeout(() => {
      darkTransition.classList.add("show");
      window.setTimeout(redirectToMainPage, REDIRECT_DELAY_MS);
    }, 500);
  }, 1000);
}

function init() {
  createStars();
  showSurpriseBtn.addEventListener("click", startCountdown);
  noBtn.addEventListener("click", handleNoButton);
  noBtn.addEventListener("mouseenter", moveNoButton);
  window.setInterval(createHeart, 1200);
}

init();