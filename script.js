// Footer year
document.getElementById('year').textContent = new Date().getFullYear();

// Mobile nav toggle
const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('.nav');
menuToggle.addEventListener('click', () => {
  nav.classList.toggle('open');
});
document.querySelectorAll('.nav-links a').forEach(link => {
  link.addEventListener('click', () => nav.classList.remove('open'));
});

// Scroll-reveal animations
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });
revealEls.forEach(el => revealObserver.observe(el));

// Animated stat counters
const statEls = document.querySelectorAll('.stat-num');
const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target;
    const target = parseInt(el.dataset.target, 10);
    const duration = 1400;
    const start = performance.now();
    function tick(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.round(eased * target);
      if (progress < 1) requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
    statObserver.unobserve(el);
  });
}, { threshold: 0.4 });
statEls.forEach(el => statObserver.observe(el));

// Newsletter form (static site — no backend, just UX feedback)
const ctaForm = document.getElementById('ctaForm');
const ctaNote = document.getElementById('ctaNote');
ctaForm.addEventListener('submit', (e) => {
  e.preventDefault();
  ctaNote.textContent = "You're in! Our team will reach out shortly.";
  ctaForm.reset();
});

// Hero chat widget — looping typing/message demo
const chatBody = document.getElementById('chatBody');
if (chatBody) {
  const script = [
    { from: 'bot', text: "Hi! I'm the TechVerses assistant. How can I help today?" },
    { from: 'user', text: "Can you set up a bot for our Shopify store?" },
    { from: 'bot', text: "Absolutely — connect Shopify in one click and I'll start answering order questions instantly." },
    { from: 'user', text: "That's exactly what we need." },
    { from: 'bot', text: "Great! Want me to book a quick demo with the team?" }
  ];

  function wait(ms) { return new Promise(resolve => setTimeout(resolve, ms)); }

  function addMessage(from, text) {
    const el = document.createElement('div');
    el.className = `msg ${from}`;
    el.textContent = text;
    chatBody.appendChild(el);
    chatBody.scrollTop = chatBody.scrollHeight;
    return el;
  }

  function addTyping() {
    const el = document.createElement('div');
    el.className = 'msg bot typing';
    el.innerHTML = '<span></span><span></span><span></span>';
    chatBody.appendChild(el);
    chatBody.scrollTop = chatBody.scrollHeight;
    return el;
  }

  async function runChatLoop() {
    while (true) {
      chatBody.innerHTML = '';
      for (const step of script) {
        await wait(step.from === 'bot' ? 900 : 500);
        if (step.from === 'bot') {
          const typingEl = addTyping();
          await wait(1100);
          typingEl.remove();
        }
        addMessage(step.from, step.text);
        await wait(400);
      }
      await wait(3200);
    }
  }
  runChatLoop();
}

// Lightweight starfield background
const canvas = document.getElementById('stars');
const ctx = canvas.getContext('2d');
let stars = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
  const count = Math.floor((canvas.width * canvas.height) / 9000);
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.4 + 0.2,
    speed: Math.random() * 0.15 + 0.03,
    twinkle: Math.random() * Math.PI * 2
  }));
}

function drawStars() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  ctx.fillStyle = '#ffffff';
  stars.forEach(star => {
    star.twinkle += 0.02;
    const alpha = 0.4 + Math.sin(star.twinkle) * 0.4;
    ctx.globalAlpha = Math.max(alpha, 0.05);
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fill();
    star.y += star.speed;
    if (star.y > canvas.height) star.y = 0;
  });
  ctx.globalAlpha = 1;
  requestAnimationFrame(drawStars);
}

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
resizeCanvas();
if (!reduceMotion) requestAnimationFrame(drawStars);
window.addEventListener('resize', resizeCanvas);
