/* ═══════════════════════════════════════════════════
   UGIP — about.js  (Bootstrap 5 + page interactions)
   ═══════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── 1. Scroll-Reveal (IntersectionObserver) ── */
  const revealEls = document.querySelectorAll('.fade-up, .fade-in');
  if (revealEls.length) {
    const revealObs = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            revealObs.unobserve(entry.target);   // animate once
          }
        });
      },
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => revealObs.observe(el));
  }

  /* ── 2. Animated Counter for Stat Numbers ── */
  function animateCounter(el) {
    const raw    = el.textContent.trim();          // e.g. "67+", "85%", "6"
    const suffix = raw.replace(/[0-9]/g, '');      // "+", "%", ""
    const target = parseInt(raw, 10);
    if (isNaN(target)) return;

    const duration = 1800;
    const start    = performance.now();

    function step(now) {
      const progress = Math.min((now - start) / duration, 1);
      // ease-out cubic
      const eased = 1 - Math.pow(1 - progress, 3);
      el.textContent = Math.floor(eased * target) + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const statNums = document.querySelectorAll('.stat-num');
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

  /* ── 3. Bootstrap Tooltips (auto-init all [data-bs-toggle="tooltip"]) ── */
  const tooltipEls = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  tooltipEls.forEach((el) => new bootstrap.Tooltip(el));

  /* ── 4. Smooth active class on department rows (hover highlight) ── */
  const deptRows = document.querySelectorAll('.dept-row');
  deptRows.forEach((row) => {
    row.addEventListener('mouseenter', () => row.classList.add('dept-active'));
    row.addEventListener('mouseleave', () => row.classList.remove('dept-active'));
  });

  /* ── 5. Footer year auto-update ── */
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();
