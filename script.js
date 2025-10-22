// Step 1: Countdown
const countdownScreen = document.getElementById('countdownScreen');
const welcomeScreen = document.getElementById('welcomeScreen');
const messageScreen = document.getElementById('messageScreen');
const countText = document.getElementById('countText');
const startBtn = document.getElementById('startBtn');
const nextBtn = document.getElementById('nextBtn');
const bgm = document.getElementById('bgm');

let count = 3;

function startCountdown() {
  countText.textContent = count;
  const t = setInterval(() => {
    count--;
    if (count <= 0) {
      clearInterval(t);
      countdownScreen.classList.add('hidden');
      welcomeScreen.classList.remove('hidden');
    } else {
      countText.textContent = count;
      countText.style.animation = 'none';
      void countText.offsetWidth;
      countText.style.animation = 'pop .6s ease';
    }
  }, 900);
}

// Step 2: Play music + show message screen
startBtn.addEventListener('click', () => {
  bgm.currentTime = 0;
  const playPromise = bgm.play();
  if (playPromise !== undefined) {
    playPromise.catch(err => console.log('Audio play blocked:', err));
  }
  setTimeout(() => {
    welcomeScreen.classList.add('hidden');
    messageScreen.classList.remove('hidden');
  }, 1000);
});

// Start countdown when page loads
window.addEventListener('load', startCountdown);

// --- Balloons + Fairies + Fireworks ---
const balloonContainer = document.getElementById('balloonContainer');
const fairyContainer = document.getElementById('fairyContainer');
const fireworksCanvas = document.getElementById('fireworks');
const ctx = fireworksCanvas.getContext('2d');

// Resize fireworks canvas
function resizeCanvas() {
  fireworksCanvas.width = window.innerWidth;
  fireworksCanvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

// Create Balloons
function createBalloon() {
  const balloon = document.createElement('div');
  balloon.classList.add('balloon');
  balloon.style.left = Math.random() * 100 + 'vw';
  balloon.style.background = `hsl(${Math.random() * 360}, 80%, 60%)`;
  balloon.style.animationDuration = 5 + Math.random() * 5 + 's';
  balloonContainer.appendChild(balloon);
  setTimeout(() => balloon.remove(), 10000);
}
setInterval(createBalloon, 600);

// Create Fairy Lights
function createFairy() {
  const fairy = document.createElement('div');
  fairy.classList.add('fairy');
  fairy.style.left = Math.random() * 100 + 'vw';
  fairy.style.top = Math.random() * 100 + 'vh';
  fairyContainer.appendChild(fairy);
  setTimeout(() => fairy.remove(), 4000);
}
setInterval(createFairy, 300);

// Fireworks
let particles = [];
function createFirework(x, y) {
  const colors = ['#ff5da2', '#fffb91', '#9cfffb', '#ff9a9e', '#c3f8ff'];
  for (let i = 0; i < 30; i++) {
    particles.push({
      x, y,
      color: colors[Math.floor(Math.random() * colors.length)],
      radius: Math.random() * 2 + 1,
      angle: Math.random() * Math.PI * 2,
      speed: Math.random() * 5 + 2,
      alpha: 1
    });
  }
}
function animateFireworks() {
  ctx.clearRect(0, 0, fireworksCanvas.width, fireworksCanvas.height);
  particles.forEach((p, i) => {
    const dx = Math.cos(p.angle) * p.speed;
    const dy = Math.sin(p.angle) * p.speed + 0.1;
    p.x += dx;
    p.y += dy;
    p.alpha -= 0.02;
    ctx.fillStyle = p.color;
    ctx.globalAlpha = p.alpha;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fill();
    if (p.alpha <= 0) particles.splice(i, 1);
  });
  ctx.globalAlpha = 1;
  requestAnimationFrame(animateFireworks);
}
animateFireworks();
setInterval(() => createFirework(Math.random()*window.innerWidth, Math.random()*window.innerHeight/2), 1200);

// --- Slideshow Logic ---
const slideshowScreen = document.getElementById('slideshowScreen');
const slideImage = document.getElementById('slideImage');
const slideCaption = document.getElementById('slideCaption');

const slides = [
  { img: 'huda1.jpg', text: 'Your smile is my favorite sunshine ☀️' },
  { img: 'huda2.jpg', text: 'Every moment with you is special 💕' },
  { img: 'huda3.jpg', text: 'You’re a blessing wrapped in love 🎁' },
  { img: 'huda4.jpg', text: 'The world is brighter with you in it 🌸' },
  { img: 'huda5.jpg', text: 'Sister by heart, forever my best friend 💫' },
  { img: 'huda6.jpg', text: 'Your laughter makes everything better 😄' },
  { img: 'huda7.jpg', text: 'No distance can fade our bond 💖' },
  { img: 'huda8.jpg', text: 'You make life so colorful 🌈' },
  { img: 'huda9.jpg', text: 'A soul so pure deserves endless joy ✨' },
  { img: 'huda10.jpg', text: 'Happy Birthday, my precious sister 🎂' }
];

let currentSlide = 0;

// Show one slide at a time
function showSlide() {
  const { img, text } = slides[currentSlide];
  slideImage.src = img;
  slideCaption.textContent = text;
  slideImage.classList.remove('fade');
  void slideImage.offsetWidth;
  slideImage.classList.add('fade');
  slideCaption.style.animation = 'none';
  void slideCaption.offsetWidth;
  slideCaption.style.animation = 'fadeIn 2s ease 1s forwards';

  currentSlide++;
  if (currentSlide < slides.length) {
    setTimeout(showSlide, 4000);
  } else {
    setTimeout(showFinalScreen, 4500);
  }
}

// Jab "Next" dabaye → slideshow start
nextBtn.addEventListener('click', () => {
  messageScreen.classList.add('hidden');
  slideshowScreen.classList.remove('hidden');
  currentSlide = 0;
  showSlide();
});

// --- Final Paragraph Screen ---
const finalScreen = document.getElementById('finalScreen');
const endBtn = document.getElementById('endBtn');

function showFinalScreen() {
  slideshowScreen.classList.add('hidden');
  finalScreen.classList.remove('hidden');
}

// End button
endBtn.addEventListener('click', () => {
  alert("🎉 The End — Made with Love for Dr. Huda 💕");
});
