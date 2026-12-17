(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const supportsFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ----------------------------------------------------------
   * 1. Hero Typewriter Effect
   * ---------------------------------------------------------- */
  function initTypewriter() {
    const el = document.getElementById('hero-typewriter');
    if (!el) return;

    const rawWords = el.getAttribute('data-words');
    const words = rawWords
      ? rawWords.split('|').map((w) => w.trim()).filter(Boolean)
      : ['Ciência de Dados', 'Análise de Dados', 'Machine Learning', 'Python & BI'];

    if (!words.length) return;

    if (prefersReducedMotion) {
      el.textContent = words.join(' · ');
      return;
    }

    let wordIndex = 0;
    let charIndex = words[0].length;
    let isDeleting = true;

    function tick() {
      if (document.hidden) {
        window.setTimeout(tick, 400);
        return;
      }

      const currentWord = words[wordIndex];

      if (isDeleting) {
        charIndex -= 1;
        el.textContent = currentWord.slice(0, charIndex);

        if (charIndex <= 0) {
          isDeleting = false;
          wordIndex = (wordIndex + 1) % words.length;
          window.setTimeout(tick, 280);
          return;
        }
        window.setTimeout(tick, 42);
      } else {
        charIndex += 1;
        el.textContent = currentWord.slice(0, charIndex);

        if (charIndex >= currentWord.length) {
          isDeleting = true;
          window.setTimeout(tick, 1850);
          return;
        }
        window.setTimeout(tick, 76);
      }
    }

    // Hold initial word briefly before cycling
    window.setTimeout(tick, 1500);
  }

  /* ----------------------------------------------------------
   * 2. Scroll Reveal (IntersectionObserver)
   * ---------------------------------------------------------- */
  function initScrollReveal() {
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      return;
    }

    const selector = '.quarto-grid-item, .skill-box, .info-card';
    const elements = Array.from(document.querySelectorAll(selector));
    if (!elements.length) return;

    elements.forEach((el, idx) => {
      el.classList.add('reveal-hidden');
      const staggerMs = (idx % 3) * 75;
      el.style.transitionDelay = `${staggerMs}ms`;
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;

          const target = entry.target;
          target.classList.remove('reveal-hidden');
          target.classList.add('reveal-visible');
          observer.unobserve(target);

          // Clear stagger delay after entrance so hover remains snappy
          window.setTimeout(() => {
            target.style.transitionDelay = '';
            target.style.willChange = 'auto';
          }, 750);
        });
      },
      {
        threshold: 0.08,
        rootMargin: '0px 0px -24px 0px',
      }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ----------------------------------------------------------
   * 3. Purple Cursor Spotlight on Cards
   * ---------------------------------------------------------- */
  function initSpotlight() {
    if (prefersReducedMotion || !supportsFinePointer) return;

    const cards = document.querySelectorAll('.quarto-grid-item, .skill-box');
    if (!cards.length) return;

    cards.forEach((card) => {
      let rafId = null;

      card.addEventListener(
        'pointermove',
        (event) => {
          if (rafId) return;
          const clientX = event.clientX;
          const clientY = event.clientY;

          rafId = window.requestAnimationFrame(() => {
            const rect = card.getBoundingClientRect();
            const x = clientX - rect.left;
            const y = clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x.toFixed(1)}px`);
            card.style.setProperty('--mouse-y', `${y.toFixed(1)}px`);
            rafId = null;
          });
        },
        { passive: true }
      );
    });
  }

  function init() {
    initTypewriter();
    initScrollReveal();
    initSpotlight();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
