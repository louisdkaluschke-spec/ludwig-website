/* ══════════════════════════════════════════
   LUDWIG — Shared Scripts
   ══════════════════════════════════════════ */

// ── PAGE TRANSITION OVERLAY ──
(function() {
  // Create overlay element
  const overlay = document.createElement('div');
  overlay.className = 'page-transition';
  document.body.prepend(overlay);

  // Fade in (reveal) on page load
  requestAnimationFrame(() => {
    overlay.classList.add('in');
  });

  // Intercept internal links
  document.addEventListener('click', function(e) {
    const link = e.target.closest('a');
    if (!link) return;
    const href = link.getAttribute('href');
    // Skip: external, hash-only, mailto, tel, target="_blank"
    if (!href || href.startsWith('#') || href.startsWith('mailto:') ||
        href.startsWith('tel:') || href.startsWith('http') ||
        link.target === '_blank') return;

    e.preventDefault();
    overlay.classList.remove('in');
    overlay.classList.add('out');
    setTimeout(() => { window.location.href = href; }, 520);
  });
})();

// ── SCROLL PROGRESS BAR ──
(function() {
  const bar = document.createElement('div');
  bar.className = 'scroll-progress';
  document.body.prepend(bar);

  function updateBar() {
    const scrolled = window.scrollY;
    const total = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = (total > 0 ? (scrolled / total) * 100 : 0) + '%';
  }
  window.addEventListener('scroll', updateBar, { passive: true });
  updateBar();
})();

// ── CUSTOM CURSOR ──
(function() {
  if (window.innerWidth <= 1024) return;

  const dot  = document.createElement('div');
  const ring = document.createElement('div');
  dot.className  = 'cursor-dot';
  ring.className = 'cursor-ring';
  document.body.appendChild(dot);
  document.body.appendChild(ring);
  document.body.classList.add('cursor-active');

  let mouseX = 0, mouseY = 0;
  let ringX  = 0, ringY  = 0;
  let raf;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX; mouseY = e.clientY;
    dot.style.left  = mouseX + 'px';
    dot.style.top   = mouseY + 'px';
  });

  // Ring follows with lag
  function animateRing() {
    ringX += (mouseX - ringX) * .14;
    ringY += (mouseY - ringY) * .14;
    ring.style.left = ringX + 'px';
    ring.style.top  = ringY + 'px';
    raf = requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover state on interactive elements
  const hoverEls = 'a, button, .apt-card, .coll-item, .dist-card, .filter-btn, input, select, textarea, .gallery-grid-main, .gallery-grid-sub';
  document.addEventListener('mouseover', e => {
    if (e.target.closest(hoverEls)) { dot.classList.add('hover'); ring.classList.add('hover'); }
  });
  document.addEventListener('mouseout', e => {
    if (e.target.closest(hoverEls)) { dot.classList.remove('hover'); ring.classList.remove('hover'); }
  });

  // Click ripple
  document.addEventListener('mousedown', () => { dot.classList.add('click'); ring.classList.add('click'); });
  document.addEventListener('mouseup',   () => { dot.classList.remove('click'); ring.classList.remove('click'); });

  // Hide when leaving window
  document.addEventListener('mouseleave', () => { dot.style.opacity = '0'; ring.style.opacity = '0'; });
  document.addEventListener('mouseenter', () => { dot.style.opacity = '1'; ring.style.opacity = '1'; });
})();

// ── HERO PARALLAX ──
(function() {
  const hero = document.querySelector('.hero');
  if (!hero) return;
  const slides = hero.querySelectorAll('.hero-slide');

  function onScroll() {
    const y = window.scrollY;
    if (y > window.innerHeight) return;
    slides.forEach(s => {
      s.style.transform = `translateY(${y * 0.35}px)`;
    });
  }
  window.addEventListener('scroll', onScroll, { passive: true });
})();

// ── NUMBER COUNTER ANIMATION ──
(function() {
  const counters = document.querySelectorAll('.stat-val, .number-val, .reviews-agg-val');
  if (!counters.length) return;

  function animateCount(el) {
    const raw = el.textContent.trim();
    // Parse: "4.95", "300+", "24/7", "6"
    const hasPlus = raw.includes('+');
    const isSlash = raw.includes('/');
    if (isSlash) return; // Skip "24/7"

    const target = parseFloat(raw.replace('+', ''));
    const isFloat = raw.includes('.');
    const decimals = isFloat ? (raw.split('.')[1]?.length || 0) : 0;
    const duration = 1200;
    const start = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3); // cubic ease-out
      const current = target * ease;
      el.textContent = (isFloat ? current.toFixed(decimals) : Math.floor(current)) + (hasPlus ? '+' : '');
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) {
        animateCount(e.target);
        observer.unobserve(e.target);
      }
    });
  }, { threshold: .5 });

  counters.forEach(el => observer.observe(el));
})();

// ── STAGGERED GRID REVEALS ──
(function() {
  // Automatically stagger children of grid containers
  const grids = document.querySelectorAll('.apt-grid, .featured-grid, .similar-grid, .reviews-grid, .values-grid, .team-grid, .why-grid');
  grids.forEach(grid => {
    grid.classList.add('reveal-stagger');
    grid.querySelectorAll('.reveal, .apt-card, .review-card, .value-card, .team-card, .why-card').forEach((child, i) => {
      child.style.transitionDelay = (i * 0.08) + 's';
      if (!child.classList.contains('reveal')) child.classList.add('reveal');
    });
  });

  // Re-run reveal observer for newly staggered elements
  const observer = new IntersectionObserver(entries => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal:not(.visible)').forEach(el => observer.observe(el));
})();

// ── LAZY IMAGE FADE-IN ──
(function() {
  document.querySelectorAll('img[loading="lazy"]').forEach(img => {
    if (img.complete) { img.classList.add('loaded'); return; }
    img.addEventListener('load', () => img.classList.add('loaded'));
  });
})();

// ── NAV SCROLL ──
(function() {
  const nav = document.getElementById('navbar');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 60);
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// ── MOBILE MENU ──
(function() {
  const hamburger = document.getElementById('hamburger');
  const mobileMenu = document.getElementById('mobileMenu');
  const closeBtn   = document.getElementById('mobileMenuClose');
  if (!hamburger || !mobileMenu) return;
  hamburger.addEventListener('click', () => mobileMenu.classList.add('open'));
  closeBtn && closeBtn.addEventListener('click', () => mobileMenu.classList.remove('open'));
  mobileMenu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => mobileMenu.classList.remove('open')));
})();

// ── REVEAL ON SCROLL ──
(function() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); observer.unobserve(e.target); } });
  }, { threshold: 0.1 });
  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => observer.observe(el));
})();

// ── HERO SLIDESHOW ──
(function() {
  const slides = document.querySelectorAll('.hero-slide');
  const dots   = document.querySelectorAll('.hero-dot');
  if (!slides.length) return;
  let current = 0, timer;

  function show(i) {
    slides[current].classList.remove('active');
    dots[current] && dots[current].classList.remove('active');
    current = i;
    slides[current].classList.add('active');
    dots[current] && dots[current].classList.add('active');
  }
  function next() { show((current + 1) % slides.length); }

  timer = setInterval(next, 5500);
  dots.forEach((d, i) => d.addEventListener('click', () => { clearInterval(timer); show(i); timer = setInterval(next, 5500); }));
})();

// ── SEARCH BAR DATE PICKER ──
(function() {
  const checkIn  = document.getElementById('search-checkin');
  const checkOut = document.getElementById('search-checkout');
  if (!checkIn || !checkOut || typeof flatpickr === 'undefined') return;

  const fpIn = flatpickr(checkIn, {
    locale: 'de', dateFormat: 'd. M Y', minDate: 'today',
    onChange: ([d]) => { fpOut.set('minDate', d); }
  });
  const fpOut = flatpickr(checkOut, {
    locale: 'de', dateFormat: 'd. M Y', minDate: 'today'
  });
})();

// ── BOOKING WIDGET ──
// Uses DOMContentLoaded so inline scripts can set data-price first
document.addEventListener('DOMContentLoaded', function() {
  const checkIn  = document.getElementById('bw-checkin');
  const checkOut = document.getElementById('bw-checkout');
  const nights   = document.getElementById('bw-nights');
  const subtotal = document.getElementById('bw-subtotal');
  const fee      = document.getElementById('bw-fee');
  const total    = document.getElementById('bw-total');
  if (!checkIn || !checkOut || typeof flatpickr === 'undefined') return;

  // Read price lazily so inline script has time to set it
  function getPrice() {
    return parseFloat(document.getElementById('bw-price-base')?.dataset.price || 200);
  }

  function recalc() {
    const a = fpIn.selectedDates[0], b = fpOut.selectedDates[0];
    if (!a || !b) { if (nights) nights.textContent = 'Wählen Sie Daten'; return; }
    const n   = Math.round((b - a) / 86400000);
    const sub = n * getPrice();
    const f   = Math.round(sub * 0.12);
    if (nights)   nights.textContent   = n + ' Nacht' + (n !== 1 ? 'e' : '');
    if (subtotal) subtotal.textContent  = sub.toFixed(0) + ' €';
    if (fee)      fee.textContent       = f.toFixed(0) + ' €';
    if (total)    total.textContent     = (sub + f).toFixed(0) + ' €';
  }

  const fpIn = flatpickr(checkIn, {
    locale: 'de', dateFormat: 'd. M Y', minDate: 'today',
    onChange: ([d]) => { fpOut.set('minDate', d); recalc(); }
  });
  const fpOut = flatpickr(checkOut, {
    locale: 'de', dateFormat: 'd. M Y', minDate: 'today',
    onChange: recalc
  });
});

// ── SMOOTH ANCHOR LINKS ──
(function() {
  document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); target.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  });
})();

// ── COLLECTION TABS ──
(function() {
  const tabs    = document.querySelectorAll('.coll-tab');
  const panels  = document.querySelectorAll('.coll-panel');
  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      panels[i] && panels[i].classList.add('active');
    });
  });
})();

// ── NEWSLETTER ──
(function() {
  const form = document.getElementById('newsletter-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const input = form.querySelector('input');
    if (!input?.value) return;
    input.value = '';
    const btn = form.querySelector('button');
    if (btn) { const orig = btn.textContent; btn.textContent = 'Danke!'; setTimeout(() => btn.textContent = orig, 3000); }
  });
})();

// ── BOOKING FORM ──
(function() {
  const form = document.getElementById('inquiry-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const btn = form.querySelector('[type=submit]');
    if (btn) { const orig = btn.textContent; btn.textContent = 'Anfrage gesendet ✓'; btn.style.background = '#4a7c59'; setTimeout(() => { btn.textContent = orig; btn.style.background = ''; }, 4000); }
  });
})();
