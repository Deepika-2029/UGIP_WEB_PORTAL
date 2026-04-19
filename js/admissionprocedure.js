/* ═══════════════════════════════════════════════════
   UGIP — admissionprocedure.js  (Bootstrap 5 + page interactions)
   ═══════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── 1. Scroll-Reveal (IntersectionObserver) ── */
  const revealEls = document.querySelectorAll('.fade-up, .fade-in');
  if (revealEls.length) {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 }
    );
    revealEls.forEach((el) => obs.observe(el));
  }

  /* ── 2. Animated Counter for stat-num (numbers only) ── */
  function animateCounter(el) {
    const raw    = el.textContent.trim();
    const suffix = raw.replace(/[0-9,]/g, '');
    const numStr = raw.replace(/[^0-9]/g, '');
    const target = parseInt(numStr, 10);
    if (isNaN(target) || target === 0) return;   // skip UBTER, ₹8,400 etc.

    const duration = 1600;
    const start    = performance.now();
    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      const eased    = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const statNums = document.querySelectorAll('.stat-num');
  if (statNums.length) {
    const cObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            animateCounter(entry.target);
            cObs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );
    statNums.forEach((el) => cObs.observe(el));
  }

  /* ── 3. Bootstrap Tooltips auto-init ── */
  if (typeof bootstrap !== 'undefined') {
    document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(
      (el) => new bootstrap.Tooltip(el)
    );
  }

  /* ── 4. Step card hover pulse ── */
  document.querySelectorAll('.step-card').forEach((card) => {
    card.addEventListener('mouseenter', () => {
      const num = card.querySelector('.step-num');
      if (num) num.style.transform = 'scale(1.15)';
    });
    card.addEventListener('mouseleave', () => {
      const num = card.querySelector('.step-num');
      if (num) num.style.transform = 'scale(1)';
    });
  });

  /* ── 5. Footer year auto-update ── */
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();
