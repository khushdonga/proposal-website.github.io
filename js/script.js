const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const gif = document.getElementById("reactionGif");
const music = document.getElementById("bgMusic");
function enableSound() {
  if (music) {
    music.muted = false;
    music.volume = 0.7; // smooth volume
    music.play();
  }
  document.removeEventListener("click", enableSound);
  document.removeEventListener("touchstart", enableSound);
}

// first interaction anywhere on page
document.addEventListener("click", enableSound);
document.addEventListener("touchstart", enableSound);


/* GIF LIST */
const sadGifs = [
  "gifs/sad1.gif",
  "gifs/sad2.gif",
  "gifs/sad3.gif",
  "gifs/sad4.gif",
  "gifs/sad5.webp"
];

let scale = 1;
let gifIndex = 0;

/* NO CLICK */
if (noBtn) {
  noBtn.addEventListener("click", () => {
    gifIndex = (gifIndex + 1) % sadGifs.length;
    gif.src = sadGifs[gifIndex];

    scale += 0.3;
    yesBtn.style.transform = `scale(${scale})`;
    yesBtn.innerText = "YES 😭❤️";
  });
}

/* YES CLICK */
if (yesBtn) {
  yesBtn.addEventListener("click", () => {
    window.location.href = "propose.html";
  });
}

/* HEART PARTICLES */
const heartContainer = document.getElementById("heart-container");

function createHeart() {
  const heart = document.createElement("div");
  heart.classList.add("heart");

  const hearts = ["💖","💗","💘","💕","💓","💞"];
  heart.innerText = hearts[Math.floor(Math.random() * hearts.length)];

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.fontSize = Math.random() * 20 + 15 + "px";
  heart.style.animationDuration = Math.random() * 3 + 4 + "s";

  heartContainer.appendChild(heart);

  setTimeout(() => heart.remove(), 7000);
}

setInterval(createHeart, 400);

/* PINK HEART BACKGROUND */
const pinkContainer = document.createElement("div");
pinkContainer.className = "pink-hearts";
document.body.appendChild(pinkContainer);

function createPinkHeart() {
  const heart = document.createElement("div");
  heart.className = "pink-heart";

  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 4 + 6 + "s";
  heart.style.opacity = Math.random() * 0.5 + 0.3;
  heart.style.transform = `scale(${Math.random() + 0.5}) rotate(45deg)`;

  pinkContainer.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 10000);
}

setInterval(createPinkHeart, 500);

/* ===== GLOW HEART BACKGROUND SCRIPT ===== */

const glowBg = document.getElementById("glow-heart-bg");

function createGlowHeart() {
  if (!glowBg) return;

  const heart = document.createElement("div");
  heart.className = "glow-heart";

  // random position & size
  const size = Math.random() * 20 + 12;
  heart.style.width = size + "px";
  heart.style.height = size + "px";
  heart.style.left = Math.random() * 100 + "vw";
  heart.style.animationDuration = Math.random() * 5 + 6 + "s";

  glowBg.appendChild(heart);

  setTimeout(() => {
    heart.remove();
  }, 12000);
}

/* create hearts continuously */
setInterval(createGlowHeart, 450);
yesBtn.classList.remove("yes-jump");
void yesBtn.offsetWidth; // reset animation
yesBtn.classList.add("yes-jump");

/* ===== LETTER TYPING EFFECT ===== */
const letterEl = document.getElementById("letterText");

if (letterEl) {
  const html = letterEl.innerHTML;
  letterEl.innerHTML = "";
  let i = 0;

  function typeLetter() {
    if (i < html.length) {
      letterEl.innerHTML += html.charAt(i);
      i++;
      setTimeout(typeLetter, 28); // typing speed
    }
  }

  typeLetter();
}

