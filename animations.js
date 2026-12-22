(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const supportsFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ----------------------------------------------------------
   * 1. Top Scroll Progress Bar
   * ---------------------------------------------------------- */
  function initScrollProgress() {
    const bar = document.createElement('div');
    bar.className = 'scroll-progress-bar';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);

    let rafId = null;
    function updateBar() {
      const scrollTop = window.scrollY || document.documentElement.scrollTop;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const ratio = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      bar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      rafId = null;
    }

    window.addEventListener(
      'scroll',
      () => {
        if (!rafId) rafId = window.requestAnimationFrame(updateBar);
      },
      { passive: true }
    );
    updateBar();
  }

  /* ----------------------------------------------------------
   * 2. Ambient Drifting Data Science Code Layer & Cursor Glow
   * ---------------------------------------------------------- */
  function initAmbientAtmosphere() {
    const codeLayer = document.createElement('div');
    codeLayer.className = 'site-code-rain';
    codeLayer.setAttribute('aria-hidden', 'true');
    const snippets = [
      'SELECT * FROM public.vw_credito_bruto WHERE pd < 0.36;   •   XGBRegressor(n_estimators=400).fit(X_train, y_train)   •   cosine_similarity(cv_matrix)   •   SELECT * FROM public.vw_credito_bruto WHERE pd < 0.36;',
      'roc_auc_score(y_test, y_prob) # 0.7574   •   model.evaluate(X_test, y_test) # R² 74.19%   •   git commit -m "deploy: flask ml api"   •   roc_auc_score(y_test, y_prob) # 0.7574',
      'Pipeline([("imputer", SimpleImputer()), ("clf", CalibratedClassifierCV(SVC()))])   •   df.groupby("subject")["num_subscribers"].sum()   •   Pipeline([("imputer", SimpleImputer()), ("clf", CalibratedClassifierCV(SVC()))])',
      'import pandas as pd, numpy as np, xgboost as xgb   •   CREATE VIEW vw_credito_bruto AS SELECT c.*, h.descricao FROM credito c LEFT JOIN historico h   •   import pandas as pd, numpy as np, xgboost as xgb',
    ];
    snippets.forEach((text) => {
      const span = document.createElement('span');
      span.className = 'code-rain-line';
      span.textContent = text;
      codeLayer.appendChild(span);
    });
    document.body.prepend(codeLayer);

    if (!prefersReducedMotion && supportsFinePointer) {
      const glow = document.createElement('div');
      glow.className = 'global-cursor-glow';
      glow.setAttribute('aria-hidden', 'true');
      document.body.prepend(glow);

      let rafId = null;
      window.addEventListener(
        'pointermove',
        (event) => {
          if (rafId) return;
          const x = event.clientX;
          const y = event.clientY;
          rafId = window.requestAnimationFrame(() => {
            glow.style.setProperty('--cursor-x', `${x}px`);
            glow.style.setProperty('--cursor-y', `${y}px`);
            rafId = null;
          });
        },
        { passive: true }
      );
    }
  }

  /* ----------------------------------------------------------
   * 3. Hero Typewriter Effect
   * ---------------------------------------------------------- */
  function initTypewriter() {
    const el = document.getElementById('hero-typewriter');
    if (!el) return;

    const rawWords = el.getAttribute('data-words');
    const words = rawWords
      ? rawWords.split('|').map((w) => w.trim()).filter(Boolean)
      : ['Ciência de Dados', 'Análise de Dados', 'Machine Learning', 'SQL & Python'];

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
        window.setTimeout(tick, 40);
      } else {
        charIndex += 1;
        el.textContent = currentWord.slice(0, charIndex);

        if (charIndex >= currentWord.length) {
          isDeleting = true;
          window.setTimeout(tick, 1800);
          return;
        }
        window.setTimeout(tick, 72);
      }
    }

    window.setTimeout(tick, 1500);
  }

  /* ----------------------------------------------------------
   * 4. Live Maceió, AL Clock
   * ---------------------------------------------------------- */
  function initMaceioClock() {
    const el = document.getElementById('maceio-clock');
    if (!el) return;

    const formatter = new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Maceio',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });

    function renderTime() {
      el.textContent = formatter.format(new Date());
    }

    renderTime();
    window.setInterval(renderTime, 1000);
  }

  /* ----------------------------------------------------------
   * 5. Animated Metric Counters
   * ---------------------------------------------------------- */
  function initCounters() {
    if (prefersReducedMotion) return;
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    counters.forEach((el) => {
      const target = Number(el.getAttribute('data-count'));
      const suffix = el.getAttribute('data-suffix') || '';
      if (!Number.isFinite(target)) return;

      const duration = 900;
      const start = performance.now();

      function step(now) {
        const progress = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.max(1, Math.round(target * eased));
        el.textContent = `${current}${suffix}`;
        if (progress < 1) window.requestAnimationFrame(step);
      }

      window.requestAnimationFrame(step);
    });
  }

  /* ----------------------------------------------------------
   * 6. Scroll Reveal (IntersectionObserver)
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
      const staggerMs = (idx % 3) * 80;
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
   * 7. Purple Cursor Spotlight + Subtle 3D Tilt on Cards
   * ---------------------------------------------------------- */
  function initSpotlightAndTilt() {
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
            const px = (x / rect.width) - 0.5;
            const py = (y / rect.height) - 0.5;
            const rx = (-py * 4.5).toFixed(2);
            const ry = (px * 4.5).toFixed(2);

            card.classList.add('tilt-active');
            card.style.setProperty('--mouse-x', `${x.toFixed(1)}px`);
            card.style.setProperty('--mouse-y', `${y.toFixed(1)}px`);
            card.style.setProperty('--rx', `${rx}deg`);
            card.style.setProperty('--ry', `${ry}deg`);
            rafId = null;
          });
        },
        { passive: true }
      );

      card.addEventListener('pointerleave', () => {
        card.classList.remove('tilt-active');
        card.style.setProperty('--rx', '0deg');
        card.style.setProperty('--ry', '0deg');
      });
    });
  }

  /* ----------------------------------------------------------
   * 8. Magnetic Buttons
   * ---------------------------------------------------------- */
  function initMagneticButtons() {
    if (prefersReducedMotion || !supportsFinePointer) return;
    const buttons = document.querySelectorAll('.magnetic');
    if (!buttons.length) return;

    buttons.forEach((btn) => {
      btn.addEventListener('pointermove', (event) => {
        const rect = btn.getBoundingClientRect();
        const dx = (event.clientX - (rect.left + rect.width / 2)) * 0.16;
        const dy = (event.clientY - (rect.top + rect.height / 2)) * 0.2;
        btn.style.setProperty('--mag-x', `${dx.toFixed(1)}px`);
        btn.style.setProperty('--mag-y', `${dy.toFixed(1)}px`);
      });

      btn.addEventListener('pointerleave', () => {
        btn.style.setProperty('--mag-x', '0px');
        btn.style.setProperty('--mag-y', '0px');
      });
    });
  }

  /* ----------------------------------------------------------
   * 9. Seamless Marquee Duplication + Solid Navbar on Scroll
   * ---------------------------------------------------------- */
  function initMarquee() {
    document.querySelectorAll('.stack-track').forEach((track) => {
      if (track.dataset.cloned) return;
      Array.from(track.children).forEach((child) => {
        const clone = child.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        track.appendChild(clone);
      });
      track.dataset.cloned = 'true';
    });
  }

  function initNavbarState() {
    const nav = document.querySelector('#quarto-header .navbar');
    if (!nav) return;
    const update = () => nav.classList.toggle('nav-solid', window.scrollY > 24);
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  function init() {
    initMarquee();
    initNavbarState();
    initScrollProgress();
    initAmbientAtmosphere();
    initTypewriter();
    initMaceioClock();
    initCounters();
    initScrollReveal();
    initSpotlightAndTilt();
    initMagneticButtons();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
