/* ─────────────────────────────────────────
   PORTFOLIO — script.js
───────────────────────────────────────── */

// ── Navbar scroll state ──────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
});

// ── Active nav link on scroll ────────────
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-link:not(.nav-cta)');

const activateLink = () => {
  let current = '';
  sections.forEach(sec => {
    const top = sec.offsetTop - 120;
    if (window.scrollY >= top) current = sec.getAttribute('id');
  });
  navLinks.forEach(link => {
    link.classList.remove('active');
    if (link.getAttribute('href') === `#${current}`) link.classList.add('active');
  });
};
window.addEventListener('scroll', activateLink, { passive: true });
activateLink();

// ── Mobile menu ──────────────────────────
const hamburger = document.getElementById('hamburger');
const navMenu   = document.getElementById('nav-links');

hamburger.addEventListener('click', () => {
  const open = navMenu.classList.toggle('open');
  hamburger.classList.toggle('open', open);
  document.body.style.overflow = open ? 'hidden' : '';
});

// close on link click
navMenu.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
    document.body.style.overflow = '';
  });
});

// close on outside click
document.addEventListener('click', e => {
  if (!navMenu.contains(e.target) && !hamburger.contains(e.target)) {
    navMenu.classList.remove('open');
    hamburger.classList.remove('open');
    document.body.style.overflow = '';
  }
});

// ── Intersection Observer – reveal elements ──
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        // stagger siblings
        const siblings = entry.target.parentElement.querySelectorAll(
          '.reveal, .area-card, .timeline-item, .highlight-card'
        );
        const idx = Array.from(siblings).indexOf(entry.target);
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, idx * 80);
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12, rootMargin: '0px 0px -60px 0px' }
);

document.querySelectorAll(
  '.reveal, .area-card, .timeline-item, .highlight-card'
).forEach(el => observer.observe(el));

// ── Contact form ─────────────────────────
const form     = document.getElementById('contact-form');
const feedback = document.getElementById('form-feedback');

form.addEventListener('submit', e => {
  e.preventDefault();

  const nome     = form.nome.value.trim();
  const email    = form.email.value.trim();
  const assunto  = form.assunto.value;
  const mensagem = form.mensagem.value.trim();

  if (!nome || !email || !assunto || !mensagem) {
    showFeedback('Por favor, preencha todos os campos.', 'error');
    return;
  }
  if (!isValidEmail(email)) {
    showFeedback('Informe um e-mail válido.', 'error');
    return;
  }

  // Simulate send — replace with real endpoint / EmailJS / etc.
  const btn = form.querySelector('.btn-primary');
  btn.disabled = true;
  btn.textContent = 'Enviando…';

  setTimeout(() => {
    showFeedback('Mensagem enviada com sucesso! Entrarei em contato em breve. 💗', 'success');
    form.reset();
    btn.disabled = false;
    btn.textContent = 'Enviar mensagem';
  }, 1400);
});

function showFeedback(msg, type) {
  feedback.textContent = msg;
  feedback.style.color = type === 'error' ? '#A86158' : '#5a8a6a';
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// ── Smooth scroll for all anchor links ───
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

// ── Add .reveal class to section elements programmatically ──
// (so content fades in without needing it on every tag)
document.querySelectorAll(
  '.section-header, .about-text-col, .about-img-col, .contact-text, .contact-form, .portfolio-card'
).forEach(el => {
  if (!el.classList.contains('reveal')) el.classList.add('reveal');
  observer.observe(el);
});
