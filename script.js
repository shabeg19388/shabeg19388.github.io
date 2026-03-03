/* ===========================
   TYPED TEXT EFFECT
=========================== */
const phrases = [
  'Graduate CS Student @ Johns Hopkins',
  'ML / AI Researcher',
  'Data Science Enthusiast',
];

let phraseIdx = 0;
let charIdx = 0;
let deleting = false;
const typedEl = document.getElementById('typedText');

function type() {
  const current = phrases[phraseIdx];
  if (deleting) {
    typedEl.innerHTML = current.slice(0, charIdx--) + '<span class="cursor"></span>';
    if (charIdx < 0) { deleting = false; phraseIdx = (phraseIdx + 1) % phrases.length; setTimeout(type, 400); return; }
    setTimeout(type, 50);
  } else {
    typedEl.innerHTML = current.slice(0, charIdx++) + '<span class="cursor"></span>';
    if (charIdx > current.length) { deleting = true; setTimeout(type, 1800); return; }
    setTimeout(type, 80);
  }
}
type();

/* ===========================
   NAVBAR ACTIVE LINK
=========================== */
const sections = document.querySelectorAll('section[id]');
const navAnchors = document.querySelectorAll('.nav-links a');

function onScroll() {
  const scrollY = window.scrollY + 80;
  sections.forEach(sec => {
    if (scrollY >= sec.offsetTop && scrollY < sec.offsetTop + sec.offsetHeight) {
      navAnchors.forEach(a => a.classList.remove('active'));
      const active = document.querySelector(`.nav-links a[href="#${sec.id}"]`);
      if (active) active.classList.add('active');
    }
  });

  // Solid navbar on scroll
  const nav = document.getElementById('navbar');
  nav.style.background = window.scrollY > 20
    ? 'rgba(10, 15, 30, 0.98)'
    : 'rgba(10, 15, 30, 0.85)';
}

window.addEventListener('scroll', onScroll, { passive: true });

/* ===========================
   MOBILE TOGGLE
=========================== */
const toggle = document.getElementById('navToggle');
const links  = document.getElementById('navLinks');

toggle.addEventListener('click', () => {
  links.classList.toggle('open');
});

// close on link click
links.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => links.classList.remove('open'));
});

/* ===========================
   FADE-IN ON SCROLL
=========================== */
const fadeTargets = document.querySelectorAll(
  '.timeline-item, .project-card, .pub-item, .skill-group, .about-card, .about-text p'
);

fadeTargets.forEach(el => el.classList.add('fade-in'));

const observer = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

fadeTargets.forEach(el => observer.observe(el));
