/* =========================================================
   main.js — Interactividad HTML
   · Fondo de partículas (estrellas)
   · Drag & Drop del showcase
   · Scroll Reveal
   ========================================================= */


/* =========================================================
   1. ESTRELLAS DE FONDO (canvas 2D nativo)
   ========================================================= */
(function () {
  const canvas = document.getElementById('star-bg');
  const ctx    = canvas.getContext('2d');
  let stars    = [];

  function resize() {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  }

  function initStars() {
    stars = [];
    for (let i = 0; i < 220; i++) {
      stars.push({
        x:     Math.random() * canvas.width,
        y:     Math.random() * canvas.height,
        r:     Math.random() * 1.4 + .2,
        speed: Math.random() * .004 + .001,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  function draw(t) {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      const a = (Math.sin(t * s.speed + s.phase) + 1) / 2 * .7 + .15;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(240,244,255,${a})`;
      ctx.fill();
    });
    requestAnimationFrame(draw);
  }

  resize();
  initStars();
  window.addEventListener('resize', () => { resize(); initStars(); });
  requestAnimationFrame(draw);
})();


/* =========================================================
   2. DRAG & DROP — Showcase de proyectos
   ========================================================= */
const cards    = document.querySelectorAll('.draggable-card');
const dropZone = document.getElementById('drop-zone');
const info     = document.getElementById('project-info');

// Datos de cada proyecto — podés editar estas descripciones
const projectData = {
  'Cosmos Brand':     { emoji: '🌟', desc: 'Identidad visual completa para una startup de tecnología espacial. Paleta oscura, tipografía futurista y sistema de íconos custom.' },
  'Orbital App':      { emoji: '🛸', desc: 'App de seguimiento de satélites en tiempo real. UI minimalista con visualizaciones 3D y data en vivo de la ISS.' },
  'Nebula Web':       { emoji: '🌌', desc: 'Landing page con escenas generativas en WebGL para una agencia creativa de Berlín. Animaciones basadas en física de partículas.' },
  'Stardust Motion':  { emoji: '✨', desc: 'Pack de motion graphics para redes sociales. 40+ animaciones loop para una marca de moda de vanguardia.' },
  'Pulsar Identidad': { emoji: '💫', desc: 'Rebranding completo para productora musical. Logo animado, paleta cromática y guía de estilos digital interactiva.' },
};

let draggedCard = null;

cards.forEach(card => {
  card.addEventListener('dragstart', e => {
    draggedCard = card;
    e.dataTransfer.effectAllowed = 'move';
    setTimeout(() => card.style.opacity = '.3', 0);
  });
  card.addEventListener('dragend', () => {
    card.style.opacity = '1';
    draggedCard = null;
  });
});

dropZone.addEventListener('dragover', e => {
  e.preventDefault();
  dropZone.classList.add('drag-over');
  e.dataTransfer.dropEffect = 'move';
});

dropZone.addEventListener('dragleave', () => dropZone.classList.remove('drag-over'));

dropZone.addEventListener('drop', e => {
  e.preventDefault();
  dropZone.classList.remove('drag-over');
  if (!draggedCard) return;

  const name = draggedCard.dataset.project;
  const pd   = projectData[name];

  // Mostrar la tarjeta dentro del drop zone
  dropZone.innerHTML = '';
  const clone = draggedCard.cloneNode(true);
  clone.style.cursor  = 'default';
  clone.style.opacity = '1';
  dropZone.appendChild(clone);

  // Mostrar descripción del proyecto
  info.innerHTML = `
    <div style="font-size:2rem; margin-bottom:.5rem;">${pd.emoji}</div>
    <h3 style="font-family:'Orbitron',sans-serif; font-size:1rem; letter-spacing:.1em; color:var(--star-cyan); margin-bottom:.5rem;">${name}</h3>
    <p style="color:var(--text-muted); font-size:.88rem; max-width:560px; margin:0 auto; line-height:1.7;">${pd.desc}</p>
  `;
});


/* =========================================================
   3. SCROLL REVEAL — IntersectionObserver
   ========================================================= */
const revealEls = document.querySelectorAll('.reveal');
const observer  = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => observer.observe(el));
