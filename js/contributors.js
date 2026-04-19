/* ═══════════════════════════════════════════════════
   UGIP — contributors.js  (page-specific interactions)
   ═══════════════════════════════════════════════════ */
(function () {
  'use strict';
 
  /* ── 1. Scroll-Reveal (IntersectionObserver) ── */
  const revealEls = document.querySelectorAll('.fade-up');
  if (revealEls.length) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  }
 
  /* ── 2. Animated Counter for .ctb-stat-num ── */
  function animateCounter(el) {
    const raw    = el.textContent.trim();       // e.g. "30+", "4", "2026"
    const suffix = raw.replace(/[0-9]/g, '');   // "+", "", ""
    const target = parseInt(raw, 10);
    if (isNaN(target)) return;
 
    const duration = 1600;
    const start    = performance.now();
 
    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3);   // ease-out cubic
      el.textContent = Math.floor(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
 
  const statNums = document.querySelectorAll('.ctb-stat-num');
  if (statNums.length) {
    const counterObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            counterObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    statNums.forEach((el) => counterObs.observe(el));
  }
 
  /* ── 3. Contributor Cards — staggered entrance ── */
  const ctbCards = document.querySelectorAll('.ctb-card');
  if (ctbCards.length) {
    const cardObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity   = '1';
            entry.target.style.transform = 'translateY(0)';
            cardObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
 
    ctbCards.forEach((card, i) => {
      card.style.opacity    = '0';
      card.style.transform  = 'translateY(32px)';
      card.style.transition = `opacity .5s ease ${i * 0.08}s, transform .5s ease ${i * 0.08}s`;
      cardObs.observe(card);
    });
  }
 
  /* ── 4. Guidance Cards — staggered entrance ── */
  const guidanceCards = document.querySelectorAll('.guidance-card');
  if (guidanceCards.length) {
    const gcObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity   = '1';
            entry.target.style.transform = 'translateY(0)';
            gcObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );
 
    guidanceCards.forEach((card, i) => {
      card.style.opacity    = '0';
      card.style.transform  = 'translateY(24px)';
      card.style.transition = `opacity .5s ease ${i * 0.12}s, transform .5s ease ${i * 0.12}s`;
      gcObs.observe(card);
    });
  }
 
  /* ── 5. Tech Badges — staggered entrance ── */
  const techList = document.querySelector('.tech-list');
  if (techList) {
    const techBadges = techList.querySelectorAll('.tech-badge');
    techBadges.forEach((b) => {
      b.style.opacity   = '0';
      b.style.transform = 'translateY(14px) scale(.95)';
      b.style.transition = 'opacity .35s ease, transform .35s ease';
    });
 
    const techObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            techBadges.forEach((b, i) => {
              setTimeout(() => {
                b.style.opacity   = '1';
                b.style.transform = 'translateY(0) scale(1)';
              }, i * 55);
            });
            techObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );
    techObs.observe(techList);
  }
 
  /* ── 6. Stat strip — number scale on hover ── */
  document.querySelectorAll('.ctb-stat-num').forEach((el) => {
    el.style.display    = 'block';
    el.style.transition = 'transform .2s ease';
  });
  document.querySelectorAll('.ctb-stat').forEach((stat) => {
    const num = stat.querySelector('.ctb-stat-num');
    if (!num) return;
    stat.addEventListener('mouseenter', () => { num.style.transform = 'scale(1.1)'; });
    stat.addEventListener('mouseleave', () => { num.style.transform = 'scale(1)'; });
  });
 
  /* ── 7. Smooth scroll for any in-page anchor links ── */
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', function (e) {
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
 
  /* ── 8. Footer year auto-update ── */
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();
 
})();
 
