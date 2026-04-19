/* ═══════════════════════════════════════════════════
   UGIP — acadmicbody.js  (Bootstrap 5 + page interactions)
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
      { threshold: 0.15 }
    );
    revealEls.forEach((el) => obs.observe(el));
  }

  /* ── 2. Bootstrap Modal — Gov Card click handler ── */
  const govModalEl = document.getElementById('govModal');
  let bsModal = null;

  if (govModalEl && typeof bootstrap !== 'undefined') {
    bsModal = new bootstrap.Modal(govModalEl);
  }

  document.querySelectorAll('.gov-card').forEach((card) => {
    card.addEventListener('click', () => {
      // Populate modal fields from data-* attributes
      document.getElementById('mEmoji').textContent   = card.dataset.emoji   || '';
      document.getElementById('mGTitle').textContent  = card.dataset.title   || '';
      document.getElementById('mGDesc').textContent   = card.dataset.desc    || '';
      document.getElementById('mGRole').textContent   = card.dataset.role    || '';
      document.getElementById('mGMandate').textContent= card.dataset.mandate || '';
      document.getElementById('mGWeb').textContent    = card.dataset.website || '';
      document.getElementById('mGImpact').textContent = card.dataset.impact  || '';

      // Open Bootstrap modal
      if (bsModal) {
        bsModal.show();
      }
    });
  });

  /* ── 3. Footer year auto-update ── */
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ── 4. Bootstrap Tooltips auto-init ── */
  const tooltipEls = document.querySelectorAll('[data-bs-toggle="tooltip"]');
  if (typeof bootstrap !== 'undefined') {
    tooltipEls.forEach((el) => new bootstrap.Tooltip(el));
  }

})();
