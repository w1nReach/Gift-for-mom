const starsCanvas = document.getElementById("stars");
const stars = starsCanvas.getContext("2d");
const confettiCanvas = document.getElementById("confetti");
const confetti = confettiCanvas.getContext("2d");
const card = document.getElementById("card");
const giftButton = document.getElementById("giftButton");
const message = document.getElementById("message");
const closeMessage = document.getElementById("closeMessage");
const messageText = document.getElementById("messageText");
const hearts = document.getElementById("hearts");

let width = 0;
let height = 0;
let particles = [];
let confettiPieces = [];

function resize() {
  width = window.innerWidth;
  height = window.innerHeight;
  const ratio = Math.min(window.devicePixelRatio || 1, 2);

  [starsCanvas, confettiCanvas].forEach(canvas => {
    canvas.width = width * ratio;
    canvas.height = height * ratio;
    canvas.style.width = width + "px";
    canvas.style.height = height + "px";
  });

  stars.setTransform(ratio, 0, 0, ratio, 0, 0);
  confetti.setTransform(ratio, 0, 0, ratio, 0, 0);

  particles = Array.from({ length: Math.min(70, Math.floor(width / 18)) }, () => ({
    x: Math.random() * width,
    y: Math.random() * height,
    r: Math.random() * 2.2 + .6,
    speed: Math.random() * .25 + .08,
    alpha: Math.random() * .55 + .25
  }));
}

function drawStars() {
  stars.clearRect(0, 0, width, height);
  particles.forEach(p => {
    p.y -= p.speed;
    if (p.y < -5) {
      p.y = height + 5;
      p.x = Math.random() * width;
    }
    stars.beginPath();
    stars.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    stars.fillStyle = `rgba(255, 255, 255, ${p.alpha})`;
    stars.fill();
  });
  requestAnimationFrame(drawStars);
}

function typeMessage(text) {
  messageText.textContent = "";
  let index = 0;
  const timer = setInterval(() => {
    messageText.textContent += text[index] || "";
    index++;
    if (index > text.length) clearInterval(timer);
  }, 28);
}

function createConfetti() {
  const colors = ["#ff4f88", "#ffd166", "#ffffff", "#ff9a62", "#a855f7", "#5ed7b4"];
  confettiPieces = Array.from({ length: 180 }, () => ({
    x: width * (0.2 + Math.random() * .6),
    y: height * (.25 + Math.random() * .15),
    vx: (Math.random() - .5) * 13,
    vy: -Math.random() * 12 - 5,
    gravity: .22 + Math.random() * .12,
    size: Math.random() * 7 + 4,
    rotation: Math.random() * 360,
    spin: (Math.random() - .5) * 12,
    color: colors[Math.floor(Math.random() * colors.length)],
    life: 1
  }));
}

function drawConfetti() {
  confetti.clearRect(0, 0, width, height);
  confettiPieces = confettiPieces.filter(p => p.life > 0);

  confettiPieces.forEach(p => {
    p.vy += p.gravity;
    p.x += p.vx;
    p.y += p.vy;
    p.rotation += p.spin;
    p.vx *= .992;
    if (p.y > height - 20) p.life -= .025;

    confetti.save();
    confetti.translate(p.x, p.y);
    confetti.rotate(p.rotation * Math.PI / 180);
    confetti.fillStyle = p.color;
    confetti.fillRect(-p.size / 2, -p.size / 3, p.size, p.size * .66);
    confetti.restore();
  });

  if (confettiPieces.length) requestAnimationFrame(drawConfetti);
}

function launchHearts() {
  for (let i = 0; i < 18; i++) {
    const heart = document.createElement("span");
    heart.textContent = Math.random() > .25 ? "♥" : "♡";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (16 + Math.random() * 26) + "px";
    heart.style.animationDuration = (4 + Math.random() * 4) + "s";
    heart.style.animationDelay = Math.random() * .8 + "s";
    hearts.appendChild(heart);
    setTimeout(() => heart.remove(), 9000);
  }
}

giftButton.addEventListener("click", () => {
  message.classList.add("open");
  typeMessage("Спасибо за твоё тепло, терпение и бесконечную заботу. Желаю тебе крепкого здоровья, радостных дней, исполнения самых заветных мечтаний и много-много счастливых моментов рядом с нами.");
  createConfetti();
  requestAnimationFrame(drawConfetti);
  launchHearts();
});

closeMessage.addEventListener("click", () => message.classList.remove("open"));

card.addEventListener("mousemove", event => {
  if (window.matchMedia("(pointer: coarse)").matches) return;
  const rect = card.getBoundingClientRect();
  const x = (event.clientX - rect.left) / rect.width - .5;
  const y = (event.clientY - rect.top) / rect.height - .5;
  card.style.transform = `rotateY(${x * 5}deg) rotateX(${y * -5}deg)`;
});

card.addEventListener("mouseleave", () => {
  card.style.transform = "rotateY(0) rotateX(0)";
});

window.addEventListener("resize", resize);
resize();
drawStars();
