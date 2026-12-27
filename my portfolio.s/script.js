const slides = document.querySelectorAll('.slide');
const dotNav = document.getElementById('dotNav');
const slideLabel = document.getElementById('slideLabel');
const timerCount = document.getElementById('timerCount');
const progressFill = document.getElementById('progressFill');
const autoPlayBtn = document.getElementById('autoPlayBtn');

let currentIndex = 0;
const SLIDE_DURATION = 30; // 30 seconds per slide
let remainingSeconds = SLIDE_DURATION;
let isAutoPlay = true;
let wheelLock = false;

// 1. Create Right-Side Navigation Dots
slides.forEach((slide, idx) => {
  const dot = document.createElement('button');
  dot.classList.add('dot');
  if (idx === 0) dot.classList.add('active');
  dot.title = slide.dataset.title;
  dot.addEventListener('click', () => goToSlide(idx));
  dotNav.appendChild(dot);
});

const dots = document.querySelectorAll('.dot');

function goToSlide(index) {
  slides[currentIndex].classList.remove('active');
  dots[currentIndex].classList.remove('active');

  currentIndex = (index + slides.length) % slides.length;

  slides[currentIndex].classList.add('active');
  dots[currentIndex].classList.add('active');

  const title = slides[currentIndex].dataset.title;
  slideLabel.textContent = `0${currentIndex + 1} / 0${slides.length} — ${title}`;

  // Reset 30-second timer whenever slide changes
  remainingSeconds = SLIDE_DURATION;
  updateTimerUI();
}

function updateTimerUI() {
  timerCount.textContent = `${remainingSeconds}s`;
  const elapsedPercent = ((SLIDE_DURATION - remainingSeconds) / SLIDE_DURATION) * 100;
  progressFill.style.width = `${elapsedPercent}%`;
}

// 2. 30-Second Auto-Advance Interval
setInterval(() => {
  if (!isAutoPlay) return;
  remainingSeconds--;
  if (remainingSeconds <= 0) {
    goToSlide(currentIndex + 1);
  } else {
    updateTimerUI();
  }
}, 1000);

// Toggle Auto-Play
autoPlayBtn.addEventListener('click', () => {
  isAutoPlay = !isAutoPlay;
  autoPlayBtn.textContent = isAutoPlay ? 'Auto-Play: ON' : 'Auto-Play: PAUSED';
});

// 3. Button, Keyboard & Mouse Wheel Controls
document.getElementById('prevBtn').addEventListener('click', () => goToSlide(currentIndex - 1));
document.getElementById('nextBtn').addEventListener('click', () => goToSlide(currentIndex + 1));

document.addEventListener('keydown', (e) => {
  if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || e.key === ' ') {
    e.preventDefault();
    goToSlide(currentIndex + 1);
  } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') {
    e.preventDefault();
    goToSlide(currentIndex - 1);
  }
});

window.addEventListener('wheel', (e) => {
  if (wheelLock) return;
  wheelLock = true;
  if (e.deltaY > 0) goToSlide(currentIndex + 1);
  else goToSlide(currentIndex - 1);
  setTimeout(() => (wheelLock = false), 700);
});

// 4. ECE / VLSI Circuit & Signal Canvas Background Animation
const canvas = document.getElementById('circuitCanvas');
const ctx = canvas.getContext('2d');
let nodes = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  initNodes();
}

function initNodes() {
  nodes = [];
  const count = Math.floor((canvas.width * canvas.height) / 22000);
  for (let i = 0; i < count; i++) {
    nodes.push({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45,
      radius: Math.random() * 2 + 1
    });
  }
}

function animateCircuit() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (let i = 0; i < nodes.length; i++) {
    const a = nodes[i];
    a.x += a.vx;
    a.y += a.vy;

    if (a.x < 0 || a.x > canvas.width) a.vx *= -1;
    if (a.y < 0 || a.y > canvas.height) a.vy *= -1;

    // Draw IC Node
    ctx.beginPath();
    ctx.arc(a.x, a.y, a.radius, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(212, 175, 55, 0.55)';
    ctx.fill();

    // Draw Orthogonal PCB-style traces between nearby nodes
    for (let j = i + 1; j < nodes.length; j++) {
      const b = nodes[j];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (dist < 140) {
        ctx.beginPath();
        ctx.moveTo(a.x, a.y);
        ctx.lineTo(b.x, a.y);
        ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = `rgba(212, 175, 55, ${0.18 * (1 - dist / 140)})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    }
  }
  requestAnimationFrame(animateCircuit);
}

window.addEventListener('resize', resizeCanvas);
resizeCanvas();
animateCircuit();