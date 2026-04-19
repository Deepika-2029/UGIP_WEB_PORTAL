/* ═══════════════════════════════════════════════════
   UGIP — It.js  (page-specific interactions)
   Add custom JS for this page below.
═══════════════════════════════════════════════════ */
(function() {
  'use strict';
  // Page-specific JS for: It
})();

/* ── Inline scripts moved from HTML ── */
function toggleAcc(btn) {
  const isOpen = btn.classList.contains('open');
  btn.classList.toggle('open', !isOpen);
  btn.nextElementSibling.classList.toggle('open', !isOpen);
}
