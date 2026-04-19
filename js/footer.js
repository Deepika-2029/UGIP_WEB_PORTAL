/* ═══════════════════════════════════════════════════════
   UGIP WEBSITE — footer.js
   Back-to-top button + footer interactions
   ═══════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── Back To Top ── */
  const btt = document.getElementById('btt');
  if (btt) {
    window.addEventListener('scroll', () => {
      btt.classList.toggle('show', window.scrollY > 300);
    }, { passive: true });

    btt.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── Footer year auto-update ── */
  const yearEl = document.getElementById('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ── Animate footer links on hover (already CSS) ──
     Nothing extra needed — CSS handles transform/color.
     This file exists so each page can import page-specific
     footer logic if needed in future. ── */

})();
