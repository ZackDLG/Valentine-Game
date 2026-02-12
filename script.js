const game = document.getElementById("game");
const kuromi = document.getElementById("kuromi");
const letterText = document.getElementById("letterText");
const scoreboard = document.getElementById("scoreboard");
const music = document.getElementById("bgMusic");

music.volume = 0.2;
music.play();

let x = 178;
let y = 236;
let frame = 0;
let score = 0;
let sentenceIndex = 0;
let typing = false;

const sentences = [
  "Dear Angie 💜",
  "Every heart you catch is a piece of how much I care.",
  "I made this little game just for you.",
  "Because even something simple feels special with you.",
  "Will you be my Valentine? 💖"
];

// Kuromi animation
setInterval(() => {
  frame = (frame + 1) % 4;
  kuromi.style.backgroundPosition = `-${frame * 64}px 0px`;
}, 150);

// Movement
const keys = {};
document.addEventListener("keydown", e => keys[e.key] = true);
document.addEventListener("keyup", e => keys[e.key] = false);

function moveKuromi() {
  if (keys["ArrowLeft"]) x -= 5;
  if (keys["ArrowRight"]) x += 5;

  x = Math.max(0, Math.min(356, x));
  kuromi.style.left = x + "px";
}
setInterval(moveKuromi, 20);

// Typewriter effect
function typeSentence(text) {
  typing = true;
  letterText.innerText = "";
  let i = 0;

  const typer = setInterval(() => {
    letterText.innerText += text[i];
    i++;
    if (i >= text.length) {
      clearInterval(typer);
      typing = false;
    }
  }, 40);
}

// Hearts
function spawnHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.innerText = "💖";
  heart.style.left = Math.random() * 380 + "px";
  heart.style.top = "0px";
  game.appendChild(heart);

  const fallCheck = setInterval(() => {
    const h = heart.getBoundingClientRect();
    const k = kuromi.getBoundingClientRect();

    if (
      h.bottom > k.top &&
      h.left < k.right &&
      h.right > k.left
    ) {
      heart.remove();
      clearInterval(fallCheck);
      catchHeart(h.left, h.top);
    }
  }, 50);

  setTimeout(() => {
    heart.remove();
    clearInterval(fallCheck);
  }, 3000);
}

function catchHeart(x, y) {
  if (!typing && sentenceIndex < sentences.length) {
    typeSentence(sentences[sentenceIndex]);
    sentenceIndex++;
  }

  score++;
  scoreboard.innerText = `Hearts caught: ${score}`;

  const sparkle = document.createElement("div");
  sparkle.className = "sparkle";
  sparkle.innerText = "✨";
  sparkle.style.left = x + "px";
  sparkle.style.top = y + "px";
  game.appendChild(sparkle);
  setTimeout(() => sparkle.remove(), 600);
}

setInterval(spawnHeart, 2500);
