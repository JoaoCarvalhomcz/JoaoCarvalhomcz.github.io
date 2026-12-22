(() => {
  'use strict';

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const supportsFinePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  /* ----------------------------------------------------------
   * 1. Seamless Dual-Track Marquee Duplication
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

  /* ----------------------------------------------------------
   * 2. Floating Glass Capsule Navbar State
   * ---------------------------------------------------------- */
  function initNavbarState() {
    const nav = document.querySelector('#quarto-header .navbar');
    if (!nav) return;
    const update = () => nav.classList.toggle('nav-solid', window.scrollY > 20);
    window.addEventListener('scroll', update, { passive: true });
    update();
  }

  /* ----------------------------------------------------------
   * 3. Interactive 3D Isometric Tech System Inspector
   * ---------------------------------------------------------- */
  function initTechSystem3D() {
    const layers = Array.from(document.querySelectorAll('.stack-layer[data-layer]'));
    const panels = Array.from(document.querySelectorAll('.inspector-panel[data-panel]'));
    const idxEl = document.getElementById('inspector-index');
    const headIdxEl = document.getElementById('layer-counter');
    if (!layers.length || !panels.length) return;

    let activeIdx = 0;
    let userInteracted = false;
    let cycleTimer = null;

    function activateLayer(index, fromUser = false) {
      activeIdx = index;
      if (fromUser) {
        userInteracted = true;
        if (cycleTimer) {
          window.clearInterval(cycleTimer);
          cycleTimer = null;
        }
      }

      layers.forEach((btn, i) => {
        const isCurrent = i === index;
        btn.classList.toggle('is-active', isCurrent);
        btn.setAttribute('aria-selected', isCurrent ? 'true' : 'false');
      });

      panels.forEach((panel, i) => {
        panel.classList.toggle('is-active', i === index);
      });

      const formatted = `0${index + 1} / 0${layers.length}`;
      if (idxEl) idxEl.textContent = formatted;
      if (headIdxEl) headIdxEl.textContent = formatted;
    }

    layers.forEach((btn, idx) => {
      btn.addEventListener('click', () => activateLayer(idx, true));
      btn.addEventListener('pointerenter', () => {
        if (supportsFinePointer) activateLayer(idx, true);
      });
    });

    // Gentle auto-cycle every 4.2s until the visitor hovers/clicks a layer
    cycleTimer = window.setInterval(() => {
      if (document.hidden || userInteracted) return;
      activateLayer((activeIdx + 1) % layers.length, false);
    }, 4200);
  }

  /* ----------------------------------------------------------
   * 4. Top Laser Scroll Progress Bar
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
   * 5. Ambient Drifting Data Science Code & Cursor Spotlight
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

    if (supportsFinePointer) {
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
   * 6. Hero Typewriter Effect (Always live!)
   * ---------------------------------------------------------- */
  function initTypewriter() {
    const el = document.getElementById('hero-typewriter');
    if (!el) return;

    const rawWords = el.getAttribute('data-words');
    const words = rawWords
      ? rawWords.split('|').map((w) => w.trim()).filter(Boolean)
      : ['"Ciência de Dados"', '"Machine Learning"', '"Análise de Dados"', '"SQL & Python"'];

    if (!words.length) return;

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
          window.setTimeout(tick, 260);
          return;
        }
        window.setTimeout(tick, 36);
      } else {
        charIndex += 1;
        el.textContent = currentWord.slice(0, charIndex);

        if (charIndex >= currentWord.length) {
          isDeleting = true;
          window.setTimeout(tick, 1750);
          return;
        }
        window.setTimeout(tick, 68);
      }
    }

    window.setTimeout(tick, 1400);
  }

  /* ----------------------------------------------------------
   * 7. Live Maceió, AL Clocks (Hero + 3D Globe Bento)
   * ---------------------------------------------------------- */
  function initMaceioClocks() {
    const ids = ['maceio-clock', 'maceio-clock-bento'];
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return;

    const formatter = new Intl.DateTimeFormat('pt-BR', {
      timeZone: 'America/Maceio',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
      hour12: false,
    });

    function renderTime() {
      const nowStr = formatter.format(new Date());
      els.forEach((el) => {
        el.textContent = nowStr;
      });
    }

    renderTime();
    window.setInterval(renderTime, 1000);
  }

  /* ----------------------------------------------------------
   * 8. Animated Metric Counters
   * ---------------------------------------------------------- */
  function initCounters() {
    const counters = document.querySelectorAll('[data-count]');
    if (!counters.length) return;

    counters.forEach((el) => {
      const target = Number(el.getAttribute('data-count'));
      const suffix = el.getAttribute('data-suffix') || '';
      if (!Number.isFinite(target)) return;

      const duration = 950;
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
   * 9. Scroll Reveal (IntersectionObserver)
   * ---------------------------------------------------------- */
  function initScrollReveal() {
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') return;

    const selector = '.quarto-grid-item, .tech-system-shell, .bento-panel, .career-node, .info-card';
    const elements = Array.from(document.querySelectorAll(selector));
    if (!elements.length) return;

    elements.forEach((el, idx) => {
      el.classList.add('reveal-hidden');
      el.style.transitionDelay = `${(idx % 3) * 75}ms`;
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
          }, 750);
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -20px 0px' }
    );

    elements.forEach((el) => observer.observe(el));
  }

  /* ----------------------------------------------------------
   * 10. Purple Cursor Spotlight + Subtle 3D Tilt
   * ---------------------------------------------------------- */
  function initSpotlightAndTilt() {
    if (!supportsFinePointer) return;

    const surfaces = document.querySelectorAll('.interactive-surface, .quarto-grid-item');
    surfaces.forEach((card) => {
      const isProjectCard = card.classList.contains('quarto-grid-item');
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

            if (isProjectCard && !prefersReducedMotion) {
              const px = (x / rect.width) - 0.5;
              const py = (y / rect.height) - 0.5;
              card.classList.add('tilt-active');
              card.style.setProperty('--rx', `${(-py * 4).toFixed(2)}deg`);
              card.style.setProperty('--ry', `${(px * 4).toFixed(2)}deg`);
            }
            rafId = null;
          });
        },
        { passive: true }
      );

      if (isProjectCard) {
        card.addEventListener('pointerleave', () => {
          card.classList.remove('tilt-active');
          card.style.setProperty('--rx', '0deg');
          card.style.setProperty('--ry', '0deg');
        });
      }
    });
  }

  /* ----------------------------------------------------------
   * 11. Magnetic Buttons
   * ---------------------------------------------------------- */
  function initMagneticButtons() {
    if (prefersReducedMotion || !supportsFinePointer) return;
    document.querySelectorAll('.magnetic').forEach((btn) => {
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

  function init() {
    initMarquee();
    initNavbarState();
    initTechSystem3D();
    initScrollProgress();
    initAmbientAtmosphere();
    initTypewriter();
    initMaceioClocks();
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
