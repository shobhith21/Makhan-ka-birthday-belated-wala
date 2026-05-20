const screens = document.querySelectorAll(".screen");
const app = document.querySelector(".app");
const toast = document.getElementById("toast");
const toastText = document.getElementById("toastText");
const toastClose = document.getElementById("toastClose");
const scanButton = document.getElementById("scanButton");
const scanResult = document.getElementById("scanResult");
const scanNext = document.getElementById("scanNext");
const canvas = document.getElementById("fxCanvas");
const ctx = canvas.getContext("2d");

let pieces = [];
let toastTimer;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}

function showScreen(id) {
  screens.forEach((screen) => screen.classList.remove("active"));
  const next = document.getElementById(id);

  if (next) {
    next.classList.add("active");
    confettiBurst(id === "screen7" ? 180 : 90);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
}

function showToast(message) {
  toastText.textContent = message;
  toast.classList.add("show");
  toast.setAttribute("aria-hidden", "false");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, 2400);
}

function hideToast() {
  toast.classList.remove("show");
  toast.setAttribute("aria-hidden", "true");
}

function confettiBurst(count) {
  const colors = ["#ffd166", "#ff8c42", "#fff3df", "#4cc38a"];

  for (let index = 0; index < count; index += 1) {
    pieces.push({
      x: window.innerWidth * (0.15 + Math.random() * 0.7),
      y: window.innerHeight * (0.15 + Math.random() * 0.2),
      size: 4 + Math.random() * 8,
      speedX: (Math.random() - 0.5) * 5,
      speedY: -2 - Math.random() * 6,
      gravity: 0.12,
      rotation: Math.random() * 360,
      rotationSpeed: (Math.random() - 0.5) * 10,
      alpha: 1,
      color: colors[Math.floor(Math.random() * colors.length)]
    });
  }
}

function renderConfetti() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  pieces = pieces.filter((piece) => piece.alpha > 0.05 && piece.y < canvas.height + 24);

  pieces.forEach((piece) => {
    piece.x += piece.speedX;
    piece.y += piece.speedY;
    piece.speedY += piece.gravity;
    piece.rotation += piece.rotationSpeed;
    piece.alpha -= 0.006;

    ctx.save();
    ctx.globalAlpha = piece.alpha;
    ctx.translate(piece.x, piece.y);
    ctx.rotate((piece.rotation * Math.PI) / 180);
    ctx.fillStyle = piece.color;
    ctx.fillRect(-piece.size / 2, -piece.size / 2, piece.size, piece.size * 0.62);
    ctx.restore();
  });

  requestAnimationFrame(renderConfetti);
}

app.addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) {
    return;
  }

  const { action, target, message } = button.dataset;

  if (action === "wrong") {
    showToast(message || "Wrong answer, behen ji.");
    return;
  }

  if (action === "burst") {
    confettiBurst(220);
    showToast("Birthday mode reloaded.");
    return;
  }

  if (target) {
    showScreen(target);
  }
});

scanButton?.addEventListener("click", () => {
  scanResult?.classList.add("show");
  scanNext?.classList.remove("hidden");
  confettiBurst(120);
  showToast("Scan complete. Gussa levels confirmed.");
});

toastClose?.addEventListener("click", hideToast);
window.addEventListener("resize", resizeCanvas);

resizeCanvas();
renderConfetti();
