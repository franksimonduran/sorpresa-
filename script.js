const AUTO_PLAY_KEY = "autoPlayMusic";
const RELATIONSHIP_START_DATE = new Date("2019-05-15T00:00:00");
const message = `Deysi,

Desde que tu nombre vive en mi corazón, todo parece más bonito. Las noches brillan distinto, las canciones tienen más sentido y mis pensamientos siempre terminan buscándote a ti.

Esta carta es una forma de decirte, con dulzura y verdad, que te amo profundamente, que admiro tu esencia y que cada detalle tuyo deja una huella hermosa en mí.

Eres ternura, eres luz, eres inspiración. Y si algún día dudas de lo especial que eres, vuelve a mirar esta carta y recuerda cuánto amor puede caber en tu nombre.`;

const stars = document.getElementById("stars");
const sparkles = document.getElementById("sparkles");
const hearts = document.getElementById("hearts");
const petals = document.getElementById("petals");
const envelope = document.getElementById("envelope");
const typewriter = document.getElementById("typewriter");
const letterSign = document.getElementById("letterSign");
const music = document.getElementById("bgMusic");
const musicBtn = document.getElementById("musicBtn");
const openLetterBtn = document.getElementById("openLetterBtn");

let isTyping = false;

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

function createSparkles(total = 16) {
  for (let index = 0; index < total; index += 1) {
    const sparkle = document.createElement("span");
    sparkle.style.left = `${Math.random() * 100}%`;
    sparkle.style.top = `${Math.random() * 100}%`;
    sparkle.style.animationDelay = `${Math.random() * 5}s`;
    sparkles.appendChild(sparkle);
  }
}

function createHeart() {
  const heart = document.createElement("div");
  const symbols = ["❤", "💖", "💕", "💘"];

  heart.className = "heart";
  heart.textContent = symbols[Math.floor(Math.random() * symbols.length)];
  heart.style.left = `${Math.random() * 100}vw`;
  heart.style.animationDuration = `${5 + Math.random() * 4}s`;
  heart.style.fontSize = `${18 + Math.random() * 24}px`;

  hearts.appendChild(heart);
  window.setTimeout(() => heart.remove(), 9000);
}

function createPetal() {
  const petal = document.createElement("div");

  petal.className = "petal";
  petal.style.left = `${Math.random() * 100}vw`;
  petal.style.animationDuration = `${7 + Math.random() * 4}s`;

  petals.appendChild(petal);
  window.setTimeout(() => petal.remove(), 11000);
}

function intenseRain() {
  for (let index = 0; index < 22; index += 1) {
    window.setTimeout(createHeart, index * 140);
  }

  for (let index = 0; index < 14; index += 1) {
    window.setTimeout(createPetal, index * 180);
  }
}

function writeText(text, index = 0) {
  if (index === 0) {
    typewriter.textContent = "";
    letterSign.style.opacity = "0";
    letterSign.style.transform = "translateY(8px)";
  }

  if (index < text.length) {
    typewriter.textContent += text.charAt(index);
    window.setTimeout(() => writeText(text, index + 1), 25);
    return;
  }

  isTyping = false;
  letterSign.style.opacity = "1";
  letterSign.style.transform = "translateY(0)";
}

function createFallbackDataUrl(label) {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 750">
      <defs>
        <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
          <stop offset="0%" stop-color="#2b0d24"/>
          <stop offset="100%" stop-color="#ff5ea0"/>
        </linearGradient>
      </defs>
      <rect width="600" height="750" fill="url(#g)"/>
      <text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#ffffff" font-family="Arial, sans-serif" font-size="42">${label}</text>
    </svg>
  `;

  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function handleImageFallbacks() {
  const images = document.querySelectorAll("img[data-fallback]");

  images.forEach((image) => {
    image.addEventListener("error", () => {
      image.src = createFallbackDataUrl(image.dataset.fallback || "Foto");
    }, { once: true });
  });
}

async function tryAutoplay() {
  try {
    music.volume = 0.45;
    await music.play();
    musicBtn.textContent = "Pausar música";
  } catch {
    musicBtn.textContent = "Activar música";
  }
}

async function toggleMusic() {
  if (music.paused) {
    try {
      music.volume = 0.45;
      await music.play();
      musicBtn.textContent = "Pausar música";
    } catch {
      musicBtn.textContent = "No se pudo reproducir";
    }
    return;
  }

  music.pause();
  musicBtn.textContent = "Activar música";
}

async function autoplayFromIntro() {
  const autoplay = sessionStorage.getItem(AUTO_PLAY_KEY);

  if (autoplay !== "true") return;

  await tryAutoplay();
  sessionStorage.removeItem(AUTO_PLAY_KEY);
}

function openLetter() {
  envelope.classList.add("open");
  intenseRain();
  tryAutoplay();

  if (!isTyping && typewriter.textContent.trim() === "") {
    isTyping = true;
    window.setTimeout(() => writeText(message), 800);
  }

  envelope.scrollIntoView({ behavior: "smooth", block: "center" });
}

function updateCounter() {
  const now = new Date();
  let diff = now - RELATIONSHIP_START_DATE;

  if (diff < 0) diff = 0;

  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;

  document.getElementById("days").textContent = String(days);
  document.getElementById("hours").textContent = String(hours);
  document.getElementById("minutes").textContent = String(minutes);
  document.getElementById("seconds").textContent = String(seconds);
}

function init() {
  createStars();
  createSparkles();
  handleImageFallbacks();
  updateCounter();

  openLetterBtn.addEventListener("click", openLetter);
  musicBtn.addEventListener("click", toggleMusic);

  window.setInterval(updateCounter, 1000);
  window.setInterval(createHeart, 1100);
  window.setInterval(createPetal, 2200);

  window.addEventListener("load", async () => {
    window.setTimeout(intenseRain, 700);
    await autoplayFromIntro();
  });
}

init();
