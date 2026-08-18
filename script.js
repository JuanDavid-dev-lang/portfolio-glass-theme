/* ===========================================================
   Glassmorphism Portfolio — script.js
   Sin dependencias externas.
   =========================================================== */

document.addEventListener('DOMContentLoaded', () => {
  setYear();
  initThemeToggle();
  renderProjects();
  initScrollReveal();
  initSmoothScroll();
  initParallaxBlobs();
});

/* ---- Footer year ---- */
function setYear() {
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
}

/* ===========================================================
   THEME TOGGLE (dark/light + persistencia en localStorage)
   =========================================================== */
function initThemeToggle() {
  const root = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');
  const icon = document.getElementById('theme-icon');
  const STORAGE_KEY = 'portfolio-theme';

  // 1. Determinar tema inicial: localStorage > preferencia del sistema > light
  const saved = localStorage.getItem(STORAGE_KEY);
  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = saved || (prefersDark ? 'dark' : 'light');

  applyTheme(initialTheme);

  toggleBtn.addEventListener('click', () => {
    const current = root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
    const next = current === 'dark' ? 'light' : 'dark';
    applyTheme(next);
    localStorage.setItem(STORAGE_KEY, next);
  });

  function applyTheme(theme) {
    if (theme === 'dark') {
      root.setAttribute('data-theme', 'dark');
      icon.textContent = '☀️';
    } else {
      root.removeAttribute('data-theme');
      icon.textContent = '🌙';
    }
  }
}

/* ===========================================================
   PROJECT DATA + RENDER
   Para añadir un proyecto nuevo, solo agrega un objeto aquí.
   =========================================================== */
const projects = [
  {
    title: 'Proyecto Uno',
    desc: 'Descripción placeholder de un proyecto frontend con enfoque en UI limpia y componentes reutilizables.',
    tag: 'Web App',
    link: '#',
  },
  {
    title: 'Proyecto Dos',
    desc: 'Descripción placeholder de una landing page responsive con animaciones y micro-interacciones.',
    tag: 'Landing',
    link: '#',
  },
  {
    title: 'Proyecto Tres',
    desc: 'Descripción placeholder de un dashboard interactivo con visualización de datos en tiempo real.',
    tag: 'Dashboard',
    link: '#',
  },
  {
    title: 'Proyecto Cuatro',
    desc: 'Descripción placeholder de una app móvil-first con soporte offline y almacenamiento local.',
    tag: 'Mobile',
    link: '#',
  },
];

function renderProjects() {
  const grid = document.getElementById('projects-grid');
  if (!grid) return;

  grid.innerHTML = projects
    .map(
      (p, i) => `
    <article class="glass project-card reveal" style="transition-delay:${i * 90}ms">
      <span class="project-tag">${p.tag}</span>
      <h3 class="project-title">${p.title}</h3>
      <p class="project-desc">${p.desc}</p>
      <a class="project-link" href="${p.link}" target="_blank" rel="noopener noreferrer">Ver proyecto</a>
    </article>
  `
    )
    .join('');

  // los nodos se crean después del primer observer setup, así que
  // se re-observan aquí para que también hagan fade/slide al entrar
  observeRevealTargets(grid.querySelectorAll('.reveal'));
}

/* ===========================================================
   SCROLL REVEAL (IntersectionObserver, fade/slide escalonado)
   =========================================================== */
let revealObserver;

function initScrollReveal() {
  revealObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          revealObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15, rootMargin: '0px 0px -40px 0px' }
  );

  observeRevealTargets(document.querySelectorAll('.reveal'));
}

function observeRevealTargets(nodeList) {
  if (!revealObserver) return;
  nodeList.forEach((el) => revealObserver.observe(el));
}

/* ===========================================================
   SMOOTH SCROLL entre secciones (links del navbar)
   =========================================================== */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href');
      const target = document.querySelector(targetId);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });
}

/* ===========================================================
   PARALLAX sutil en los blobs de fondo (scroll)
   =========================================================== */
function initParallaxBlobs() {
  // se aplica sobre .blob-parallax (wrapper), no sobre .blob directamente:
  // .blob ya anima su propio transform vía @keyframes, y un transform inline
  // en el mismo elemento sería sobreescrito por la animación en cada frame.
  const wrappers = document.querySelectorAll('.blob-parallax');
  if (!wrappers.length) return;

  let ticking = false;

  window.addEventListener('scroll', () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      const y = window.scrollY;
      wrappers.forEach((wrap) => {
        const speed = parseFloat(wrap.dataset.speed) || 0.08;
        wrap.style.transform = `translateY(${y * speed}px)`;
      });
      ticking = false;
    });
  });
}
