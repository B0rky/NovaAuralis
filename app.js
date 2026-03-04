/* ===========================
   AutoWork IA — app.js
=========================== */

// ===========================
// CUSTOM CURSOR
// ===========================
const cursor = document.getElementById('cursor');
const cursorFollower = document.getElementById('cursorFollower');
let mouseX = 0, mouseY = 0;
let followerX = 0, followerY = 0;

document.addEventListener('mousemove', (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursor.style.left = mouseX + 'px';
  cursor.style.top = mouseY + 'px';
  // Mouse light
  const ml = document.getElementById('mouseLight');
  ml.style.left = mouseX + 'px';
  ml.style.top = mouseY + 'px';
});

function animateFollower() {
  followerX += (mouseX - followerX) * 0.12;
  followerY += (mouseY - followerY) * 0.12;
  cursorFollower.style.left = followerX + 'px';
  cursorFollower.style.top = followerY + 'px';
  requestAnimationFrame(animateFollower);
}
animateFollower();

document.querySelectorAll('a, button, .sol-card, .plan-card, .industria-card, .stat-card').forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});

// ===========================
// PARTICLE CANVAS
// ===========================
const canvas = document.getElementById('particleCanvas');
const ctx = canvas.getContext('2d');
let particles = [];
let animFrame;

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener('resize', resizeCanvas);

class Particle {
  constructor() { this.reset(); }
  reset() {
    this.x = Math.random() * canvas.width;
    this.y = Math.random() * canvas.height;
    this.vx = (Math.random() - 0.5) * 0.4;
    this.vy = (Math.random() - 0.5) * 0.4;
    this.radius = Math.random() * 1.5 + 0.5;
    this.opacity = Math.random() * 0.5 + 0.1;
    this.color = Math.random() > 0.5 ? '99,102,241' : '168,85,247';
  }
  update() {
    this.x += this.vx;
    this.y += this.vy;
    if (this.x < 0 || this.x > canvas.width) this.vx *= -1;
    if (this.y < 0 || this.y > canvas.height) this.vy *= -1;
  }
  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(${this.color},${this.opacity})`;
    ctx.fill();
  }
}

function initParticles() {
  particles = [];
  const count = Math.min(80, Math.floor(window.innerWidth / 15));
  for (let i = 0; i < count; i++) particles.push(new Particle());
}

function connectParticles() {
  for (let i = 0; i < particles.length; i++) {
    for (let j = i + 1; j < particles.length; j++) {
      const dx = particles[i].x - particles[j].x;
      const dy = particles[i].y - particles[j].y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < 120) {
        ctx.beginPath();
        ctx.moveTo(particles[i].x, particles[i].y);
        ctx.lineTo(particles[j].x, particles[j].y);
        ctx.strokeStyle = `rgba(99,102,241,${0.12 * (1 - dist / 120)})`;
        ctx.lineWidth = 0.6;
        ctx.stroke();
      }
    }
  }
}

function animateParticles() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach(p => { p.update(); p.draw(); });
  connectParticles();
  animFrame = requestAnimationFrame(animateParticles);
}

initParticles();
animateParticles();

// ===========================
// NAVBAR SCROLL
// ===========================
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ===========================
// MOBILE MENU
// ===========================
const menuToggle = document.getElementById('menuToggle');
const mobileMenu = document.getElementById('mobileMenu');
menuToggle.addEventListener('click', () => {
  mobileMenu.classList.toggle('open');
});
mobileMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => mobileMenu.classList.remove('open'));
});

// ===========================
// SCROLL REVEAL
// ===========================
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry, idx) => {
    if (entry.isIntersecting) {
      const delay = entry.target.dataset.delay || 0;
      setTimeout(() => {
        entry.target.classList.add('visible');
      }, parseInt(delay));
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => revealObserver.observe(el));

// ===========================
// PROBLEM BAR ANIMATION
// ===========================
const barObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const bars = entry.target.querySelectorAll('.problema-bar-fill');
      bars.forEach(bar => {
        const w = bar.dataset.width;
        setTimeout(() => { bar.style.width = w + '%'; }, 300);
      });
      barObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.problema-grid').forEach(g => barObserver.observe(g));

// ===========================
// STAT COUNTER ANIMATION
// ===========================
function animateCounter(el, target, prefix, suffix, duration = 1800) {
  let start = 0;
  const step = target / (duration / 16);
  const update = () => {
    start = Math.min(start + step, target);
    el.textContent = prefix + Math.round(start) + suffix;
    if (start < target) requestAnimationFrame(update);
  };
  update();
}

const statObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const statCards = entry.target.querySelectorAll('.stat-card');
      statCards.forEach((card, i) => {
        const valueEl = card.querySelector('.stat-value');
        const target = parseInt(valueEl.dataset.target);
        const prefix = valueEl.dataset.prefix || '';
        const suffix = valueEl.dataset.suffix || '';
        setTimeout(() => animateCounter(valueEl, target, prefix, suffix), i * 150);
      });
      statObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.3 });
document.querySelectorAll('.stats-grid').forEach(g => statObserver.observe(g));

// ===========================
// STEP FLOW LINE ANIMATION
// ===========================
const stepsObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const line = entry.target.querySelector('.steps-flow-progress');
      if (line) line.style.height = '100%';
    }
  });
}, { threshold: 0.1 });
document.querySelectorAll('.steps-container').forEach(c => stepsObserver.observe(c));

// ===========================
// WHATSAPP DEMO
// ===========================
const demoMessages = [
  { type: 'user', text: 'Hola! Quiero información sobre sus servicios de automatización', time: '10:02' },
  { type: 'typing', delay: 1200 },
  { type: 'bot', text: '¡Hola! 👋 Soy el asistente de AutoWork IA. Estoy aquí para ayudarte a automatizar tu negocio.\n\n¿Cuál es tu mayor dolor hoy? ¿Responder a clientes a tiempo, el seguimiento o la agenda manual?', time: '10:02', delay: 1200 },
  { type: 'user', text: 'Principalmente el seguimiento. Perdemos muchos clientes porque no hacemos seguimiento a tiempo', time: '10:03', delay: 2500 },
  { type: 'typing', delay: 1000 },
  { type: 'bot', text: 'Entiendo perfectamente. Es uno de los problemas más costosos en cualquier negocio. 📉\n\nNuestro sistema puede automatizar todo el seguimiento por WhatsApp y email, sin que tu equipo haga nada.\n\n¿Tienes 30 minutos esta semana para una reunión estratégica gratuita?', time: '10:03', delay: 1000 },
  { type: 'user', text: 'Sí, me interesa. ¿Cómo funciona?', time: '10:04', delay: 2000 },
  { type: 'typing', delay: 1000 },
  { type: 'bot', text: '¡Perfecto! 🚀 Tengo disponibilidad para ti:\n\n📅 Martes 5 de Marzo · 10:00 AM\n📅 Miércoles 6 de Marzo · 3:00 PM\n\n¿Cuál prefieres?', time: '10:04', delay: 1000 },
  { type: 'user', text: 'El martes a las 10 AM está bien', time: '10:05', delay: 2000 },
  { type: 'typing', delay: 1000 },
  { type: 'bot', text: '✅ ¡Perfecto, Carlos! Tu reunión está confirmada:\n\n📅 Martes, 5 de Marzo · 10:00 AM\n🔗 Google Meet (te envío el link)\n\nRecibirás una confirmación por email ahora mismo. ¡Nos vemos el martes! 💪', time: '10:05', delay: 1000 },
];

let demoRunning = false;
let demoTimeout = null;

function clearDemo() {
  const msgs = document.getElementById('phoneMessages');
  msgs.innerHTML = '';
  const email = document.getElementById('demoEmail');
  email.classList.remove('visible');
}

function runDemo() {
  if (demoRunning) return;
  demoRunning = true;
  clearDemo();
  const msgs = document.getElementById('phoneMessages');
  const email = document.getElementById('demoEmail');
  let totalDelay = 0;

  demoMessages.forEach((msg, i) => {
    totalDelay += (msg.delay || 800) + (i === 0 ? 0 : 0);

    if (msg.type === 'typing') {
      setTimeout(() => {
        const typing = document.createElement('div');
        typing.className = 'msg msg-typing';
        typing.innerHTML = '<div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div>';
        msgs.appendChild(typing);
        msgs.scrollTop = msgs.scrollHeight;

        // Remove typing indicator after a bit
        setTimeout(() => {
          if (typing.parentNode) typing.remove();
        }, msg.delay || 1000);
      }, totalDelay - (msg.delay || 1000));
    } else {
      const t = totalDelay;
      setTimeout(() => {
        const el = document.createElement('div');
        el.className = `msg msg-${msg.type}`;
        el.innerHTML = msg.text.replace(/\n\n/g, '<br><br>').replace(/\n/g, '<br>');
        const time = document.createElement('div');
        time.className = 'msg-time';
        time.textContent = msg.time;
        el.appendChild(time);
        msgs.appendChild(el);
        msgs.scrollTop = msgs.scrollHeight;

        // Show email on last bot message
        if (i === demoMessages.length - 1) {
          setTimeout(() => {
            email.classList.add('visible');
          }, 600);
        }
      }, t);
    }
  });

  const totalTime = totalDelay + 1500;
  demoTimeout = setTimeout(() => { demoRunning = false; }, totalTime);
}

document.getElementById('playDemo').addEventListener('click', () => {
  clearTimeout(demoTimeout);
  demoRunning = false;
  runDemo();
});

// Auto-play demo when in view
const demoObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting && !demoRunning) {
      setTimeout(runDemo, 500);
    }
  });
}, { threshold: 0.3 });
const demoSection = document.getElementById('demo');
if (demoSection) demoObserver.observe(demoSection);

// ===========================
// SMOOTH SCROLL NAV
// ===========================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = 80;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ===========================
// HERO PARALLAX
// ===========================
window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  const hero = document.querySelector('.hero-content');
  if (hero && scrolled < window.innerHeight) {
    hero.style.transform = `translateY(${scrolled * 0.15}px)`;
    hero.style.opacity = 1 - scrolled / (window.innerHeight * 0.8);
  }
});

// ===========================
// CARD 3D TILT EFFECT
// ===========================
document.querySelectorAll('.sol-card, .plan-card').forEach(card => {
  card.addEventListener('mousemove', (e) => {
    const rect = card.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    card.style.transform = `translateY(-6px) rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    const glow = card.querySelector('.sol-card-glow');
    if (glow) {
      glow.style.left = (e.clientX - rect.left - 100) + 'px';
      glow.style.top = (e.clientY - rect.top - 100) + 'px';
    }
  });
  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
  });
});

// ===========================
// INJECT INITIAL STATE
// ===========================
window.addEventListener('DOMContentLoaded', () => {
  // Trigger hero reveals
  setTimeout(() => {
    document.querySelectorAll('.hero .reveal').forEach(el => el.classList.add('visible'));
  }, 200);
});
