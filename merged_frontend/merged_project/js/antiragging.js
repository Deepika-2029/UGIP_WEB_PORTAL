/* ═══════════════════════════════════════════════════
   UGIP — antiragging.js  (Bootstrap 5 + page interactions)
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

  /* ── 2. Action card hover lift ── */
  document.querySelectorAll('.action-card').forEach((card) => {
    card.addEventListener('mouseenter', () => {
      const icon = card.querySelector('.action-icon');
      if (icon) {
        icon.style.transition = 'transform .25s ease';
        icon.style.transform = 'scale(1.15)';
      }
    });
    card.addEventListener('mouseleave', () => {
      const icon = card.querySelector('.action-icon');
      if (icon) icon.style.transform = 'scale(1)';
    });
  });

  /* ── 3. Committee table row highlight ── */
  document.querySelectorAll('.committee-table tbody tr').forEach((row) => {
    row.style.transition = 'background var(--t, .2s)';
  });

  /* ── 4. Bootstrap Tooltips auto-init ── */
  if (typeof bootstrap !== 'undefined') {
    document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach(
      (el) => new bootstrap.Tooltip(el)
    );
  }

  /* ── 5. Footer year auto-update ── */
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

})();
