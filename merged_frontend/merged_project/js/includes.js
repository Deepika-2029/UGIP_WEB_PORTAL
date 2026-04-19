/* ═══════════════════════════════════════════════════════
   UGIP WEBSITE — includes.js
   Dynamically loads header.html and footer.html into
   every page. Handles both placeholder-only pages and
   legacy pages that still have the old inline header.
   ═══════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── Helpers ── */
  function rootPath(file) {
    const parts = window.location.pathname.split('/').filter(Boolean);
    // If served as a file path we may have a file at the end
    const depth = parts.length > 0 && parts[parts.length - 1].includes('.') ? parts.length - 1 : parts.length;
    return (depth > 0 ? '../'.repeat(depth) : '') + file;
  }

  async function fetchHTML(file) {
    const res = await fetch(rootPath(file));
    if (!res.ok) throw new Error('Cannot load ' + file + ' (' + res.status + ')');
    return await res.text();
  }

  function removeOldInline(selector) {
    const el = document.querySelector(selector);
    if (el) el.remove();
  }

  /* ── Main ── */
  async function init() {
    try {
      const [headerHTML, footerHTML] = await Promise.all([
        fetchHTML('header.html'),
        fetchHTML('footer.html'),
      ]);

      /* ── Inject HEADER ── */
      const hPlaceholder = document.getElementById('ugip-header');
      if (hPlaceholder) {
        // Remove any old inline siteHeader so there's no duplicate
        removeOldInline('#siteHeader');
        hPlaceholder.outerHTML = headerHTML;
      } else {
        // Fallback: replace old inline header in place
        const oldHeader = document.getElementById('siteHeader');
        if (oldHeader) oldHeader.outerHTML = headerHTML;
      }

      /* Ensure backdrop exists exactly once */
      if (!document.getElementById('backdrop')) {
        const bd = document.createElement('div');
        bd.className = 'backdrop';
        bd.id = 'backdrop';
        bd.setAttribute('aria-hidden', 'true');
        document.body.appendChild(bd);
      } else {
        // Remove any extra backdrops (legacy)
        document.querySelectorAll('.backdrop').forEach((el, i) => { if (i > 0) el.remove(); });
      }

      /* ── Inject FOOTER ── */
      const fPlaceholder = document.getElementById('ugip-footer');
      if (fPlaceholder) {
        // Remove any old inline footer so there's no duplicate
        removeOldInline('.site-footer');
        removeOldInline('#btt');
        fPlaceholder.outerHTML = footerHTML;
      } else {
        const oldFooter = document.querySelector('.site-footer');
        if (oldFooter) oldFooter.outerHTML = footerHTML;
      }

    } catch (e) {
      console.warn('UGIP includes.js error:', e.message);
    }

    /* ── Init nav + footer scripts (they need the injected HTML) ── */
    loadScript('js/nav.js');
    loadScript('js/footer.js');
  }

  function loadScript(src) {
    const s = document.createElement('script');
    s.src = rootPath(src);
    s.defer = true;
    document.body.appendChild(s);
  }

  /* Run after DOM is ready */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
