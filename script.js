/* ============================================================
   COGNIFYZ TECHNOLOGIES — Web Developer Internship Landing Page
   script.js
   ============================================================ */

/* ── SCROLL REVEAL ── */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));


/* ── ACTIVE NAV LINK HIGHLIGHT ON SCROLL ── */
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a[href^="#"]');

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.getAttribute('id');
        navLinks.forEach((link) => {
          link.classList.toggle(
            'nav-active',
            link.getAttribute('href') === `#${id}`
          );
        });
      }
    });
  },
  { rootMargin: '-40% 0px -55% 0px' }
);

sections.forEach((section) => sectionObserver.observe(section));


/* ── SMOOTH SCROLL FOR ALL ANCHOR LINKS ── */
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener('click', function (e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


/* ── STICKY NAV SHADOW ON SCROLL ── */
const nav = document.querySelector('nav');

window.addEventListener('scroll', () => {
  if (window.scrollY > 10) {
    nav.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.4)';
  } else {
    nav.style.boxShadow = 'none';
  }
});


/* ── ANIMATED COUNTER FOR HERO STATS ── */
function animateCounter(el, target, duration = 1500) {
  const isSymbol = isNaN(parseFloat(target));
  if (isSymbol) return; // Skip non-numeric stats like "∞" or "1:1"

  const suffix = target.replace(/[\d.]/g, ''); // e.g. "%" or "+"
  const numericTarget = parseFloat(target);
  const start = performance.now();

  function update(now) {
    const elapsed = now - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic
    const current = Math.round(eased * numericTarget);
    el.textContent = current + suffix;
    if (progress < 1) requestAnimationFrame(update);
  }

  requestAnimationFrame(update);
}

// Trigger counters when hero stats come into view
const statNums = document.querySelectorAll('.stat-num');

const counterObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const originalText = el.textContent.trim();
        animateCounter(el, originalText);
        counterObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.5 }
);

statNums.forEach((num) => counterObserver.observe(num));


/* ── TECH TAG HOVER RIPPLE EFFECT ── */
document.querySelectorAll('.tag').forEach((tag) => {
  tag.addEventListener('mouseenter', function () {
    this.style.transform = 'translateY(-2px) scale(1.05)';
  });
  tag.addEventListener('mouseleave', function () {
    this.style.transform = '';
  });
});


/* ── BENEFIT CARD STAGGER ON SCROLL ── */
const benefitCards = document.querySelectorAll('.benefit-card');

const staggerObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add('visible');
        }, i * 80);
        staggerObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.1 }
);

benefitCards.forEach((card) => staggerObserver.observe(card));


/* ── CURRENT YEAR IN FOOTER ── */
const yearEl = document.querySelector('.footer-bottom p');
if (yearEl) {
  yearEl.textContent = yearEl.textContent.replace(
    /\d{4}/,
    new Date().getFullYear()
  );
}