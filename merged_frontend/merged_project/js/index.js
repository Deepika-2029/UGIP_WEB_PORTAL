/* ═══════════════════════════════════════════════════
   UGIP — index.js  (page-specific interactions)
═══════════════════════════════════════════════════ */
(function() {
  'use strict';

// Simple accordion for any future use
document.querySelectorAll('.acc-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const body = btn.nextElementSibling;
    const isOpen = btn.classList.contains('open');
    btn.classList.toggle('open', !isOpen);
    body.classList.toggle('open', !isOpen);
  });
});

})();

/* ── Inline scripts moved from HTML ── */
// Simple accordion for any future use
document.querySelectorAll('.acc-toggle').forEach(btn => {
  btn.addEventListener('click', () => {
    const body = btn.nextElementSibling;
    const isOpen = btn.classList.contains('open');
    btn.classList.toggle('open', !isOpen);
    body.classList.toggle('open', !isOpen);
  });
});
