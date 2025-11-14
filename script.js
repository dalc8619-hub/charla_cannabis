// Navigation toggle (mobile)
const navToggle = document.querySelector('.nav__toggle');
const navMenu = document.getElementById('menu');
if (navToggle && navMenu) {
  navToggle.addEventListener('click', () => {
    const expanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', String(!expanded));
    navMenu.classList.toggle('show');
  });
}

// Scroll progress bar
const progressBar = document.querySelector('.progress__bar');
function updateProgress() {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
  if (progressBar) progressBar.style.width = progress + '%';
}
document.addEventListener('scroll', updateProgress, { passive: true });
updateProgress();

// Reveal on scroll
const revealEls = document.querySelectorAll('.reveal');
const io = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
  for (const e of entries) {
    if (e.isIntersecting) {
      e.target.classList.add('in-view');
      observer.unobserve(e.target);
    }
  }
}) : null;
const observer = io;
if (observer) revealEls.forEach(el => observer.observe(el));
else revealEls.forEach(el => el.classList.add('in-view'));

// Accordion
document.querySelectorAll('.accordion__header').forEach((btn) => {
  const panel = btn.nextElementSibling;
  if (!panel) return;
  panel.setAttribute('aria-hidden', 'true');
  btn.addEventListener('click', () => {
    const expanded = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!expanded));
    panel.setAttribute('aria-hidden', String(expanded));
  });
});

// Tabs in América section
const tabs = document.querySelectorAll('.tab');
const panels = document.querySelectorAll('.tab__panel');
tabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    const id = tab.getAttribute('aria-controls');
    tabs.forEach(t => { t.classList.remove('is-active'); t.setAttribute('aria-selected','false'); });
    panels.forEach(p => { p.classList.remove('is-active'); p.hidden = true; });
    tab.classList.add('is-active'); tab.setAttribute('aria-selected','true');
    const target = document.getElementById(id);
    if (target) { target.classList.add('is-active'); target.hidden = false; target.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
  });
});

// Duo toggle (Medicina vs Impacto)
const duoButtons = document.querySelectorAll('.duo__btn');
const duoPanels = document.querySelectorAll('.duo__panel');
duoButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    const view = btn.dataset.view;
    duoButtons.forEach(b => { b.classList.remove('is-active'); b.setAttribute('aria-pressed','false'); });
    btn.classList.add('is-active'); btn.setAttribute('aria-pressed','true');
    duoPanels.forEach(p => {
      const isTarget = p.dataset.panel === view;
      p.classList.toggle('is-active', isTarget);
      p.hidden = !isTarget;
    });
  });
});

// Quiz interaction
document.querySelectorAll('.quiz').forEach((quiz) => {
  const feedback = quiz.querySelector('.quiz__feedback');
  quiz.querySelectorAll('button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const correct = btn.dataset.correct === 'true';
      if (feedback) {
        feedback.textContent = correct ? '¡Correcto! Fue la civilización de los Escitas.' : 'No exactamente. Fue la civilización de los Escitas.';
        feedback.style.color = correct ? 'var(--accent)' : 'var(--danger)';
      }
    });
  });
});

// Typewriter effect for the metaphor
const tw = document.querySelector('.typewriter__text');
if (tw) {
  const text = '"La historia del cannabis es como un hilo, el mismo hilo de cáñamo que sirvió para hacer las velas de los barcos de Colón y los sacos de los campesinos. Ese hilo fue trenzado por la necesidad humana: primero, por la necesidad de fibra fuerte y papel duradero; luego, por la necesidad medicinal y espiritual. Pero, al final, la prohibición lo convirtió en una cuerda que ata, reflejando nuestra incapacidad moderna para equilibrar su herencia ancestral con los riesgos de su consumo."';
  tw.textContent = '';
  let i = 0;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const speed = reduceMotion ? 0 : 18;
  function type() {
    if (i <= text.length) {
      tw.textContent = text.slice(0, i++);
      if (speed === 0) { i = text.length + 1; }
      else setTimeout(type, speed);
    }
  }
  type();
}

// Back to top button
const toTop = document.querySelector('.to-top');
if (toTop) {
  const onScroll = () => {
    if (window.scrollY > 600) toTop.classList.add('show');
    else toTop.classList.remove('show');
  };
  document.addEventListener('scroll', onScroll, { passive: true });
  toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// Gentle parallax for hero content (disabled if reduced motion)
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
if (!reduceMotion) {
  const hero = document.querySelector('.hero__content');
  if (hero) {
    document.addEventListener('mousemove', (e) => {
      const x = (e.clientX / window.innerWidth - 0.5) * 8;
      const y = (e.clientY / window.innerHeight - 0.5) * 8;
      hero.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    });
  }
}

// Lightbox for images
(function setupLightbox(){
  const imgs = document.querySelectorAll('figure.media img');
  if (!imgs.length) return;
  const lb = document.createElement('div');
  lb.className = 'lightbox';
  lb.setAttribute('role', 'dialog');
  lb.setAttribute('aria-modal', 'true');
  lb.innerHTML = '<button class="lightbox__close" aria-label="Cerrar">×</button><img class="lightbox__img" alt=""><p class="lightbox__caption"></p>';
  document.body.appendChild(lb);
  const imgEl = lb.querySelector('.lightbox__img');
  const capEl = lb.querySelector('.lightbox__caption');
  const closeBtn = lb.querySelector('.lightbox__close');

  function openLB(src, alt, caption) {
    if (imgEl) imgEl.src = src;
    if (imgEl) imgEl.alt = alt || '';
    if (capEl) capEl.textContent = caption || '';
    lb.classList.add('show');
  }
  function closeLB() {
    lb.classList.remove('show');
    if (imgEl) imgEl.src = '';
  }
  lb.addEventListener('click', (e) => {
    if (e.target === lb) closeLB();
  });
  closeBtn.addEventListener('click', closeLB);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeLB(); });

  imgs.forEach((im) => {
    im.style.cursor = 'zoom-in';
    im.addEventListener('click', () => {
      const fig = im.closest('figure');
      const caption = fig && fig.querySelector('figcaption') ? fig.querySelector('figcaption').textContent : '';
      openLB(im.currentSrc || im.src, im.alt, caption);
    });
  });
})();
