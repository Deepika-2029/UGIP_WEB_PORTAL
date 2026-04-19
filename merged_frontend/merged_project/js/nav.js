/* ═══════════════════════════════════════════════════════
   UGIP WEBSITE — nav.js  (FIXED - Mobile Hamburger)
   Navigation interactions: mobile drawer, dropdown,
   scroll-hide header, active link detection
   ═══════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* Wait for DOM to be fully ready */
  function init() {
    const header   = document.getElementById('siteHeader');
    const menuBtn  = document.getElementById('menuBtn');
    const navList  = document.getElementById('navList');
    const backdrop = document.getElementById('backdrop');

    /* Safety check - if elements not found, do nothing */
    if (!header || !menuBtn || !navList || !backdrop) {
      console.warn('UGIP Nav: Required elements not found', { header, menuBtn, navList, backdrop });
      return;
    }

    const mob = () => window.innerWidth < 992;

    /* ── Open / Close mobile drawer ── */
    function openDrawer() {
      navList.classList.add('open');
      backdrop.classList.add('show');
      menuBtn.classList.add('open');
      menuBtn.setAttribute('aria-expanded', 'true');
      document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
      navList.classList.remove('open');
      backdrop.classList.remove('show');
      menuBtn.classList.remove('open');
      menuBtn.setAttribute('aria-expanded', 'false');
      document.body.style.overflow = '';
      navList.querySelectorAll('.dropdown.open').forEach(d => d.classList.remove('open'));
      navList.querySelectorAll('.has-drop.drop-open').forEach(l => l.classList.remove('drop-open'));
    }

    /* Hamburger click */
    menuBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      navList.classList.contains('open') ? closeDrawer() : openDrawer();
    });

    /* Backdrop click closes drawer */
    backdrop.addEventListener('click', closeDrawer);

    /* ── Mobile accordion dropdowns ── */
    navList.querySelectorAll('.has-drop').forEach(function (trigger) {
      trigger.addEventListener('click', function (e) {
        if (!mob()) return;
        e.preventDefault();
        e.stopPropagation();
        const drop   = this.closest('.drop-wrap').querySelector('.dropdown');
        const isOpen = drop.classList.contains('open');
        /* Close all open dropdowns */
        navList.querySelectorAll('.dropdown.open').forEach(d => d.classList.remove('open'));
        navList.querySelectorAll('.has-drop.drop-open').forEach(l => l.classList.remove('drop-open'));
        if (!isOpen) {
          drop.classList.add('open');
          this.classList.add('drop-open');
        }
      });
    });

    /* Close drawer when a non-dropdown nav link is clicked on mobile */
    navList.querySelectorAll('a:not(.has-drop)').forEach(function (a) {
      a.addEventListener('click', function () {
        if (mob()) setTimeout(closeDrawer, 120);
      });
    });

    /* Close on window resize to desktop */
    window.addEventListener('resize', function () {
      if (!mob() && navList.classList.contains('open')) {
        closeDrawer();
      }
    });

    /* ── Scroll: scrolled class + hide/show on desktop ── */
    let lastY = 0;
    window.addEventListener('scroll', function () {
      const y = window.scrollY;
      header.classList.toggle('scrolled', y > 10);
      if (!mob()) header.classList.toggle('hide', y > 100 && y > lastY);
      lastY = y;
    }, { passive: true });

    /* ── Active nav link detection based on pathname ── */
    const path = window.location.pathname.split('/').pop() || 'index.html';
    navList.querySelectorAll('a[href]').forEach(function (a) {
      const href = a.getAttribute('href').split('/').pop();
      if (href && href !== '#' && href === path) {
        a.classList.add('active');
      }
    });

    /* ── Keyboard: close on Escape ── */
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeDrawer();
    });
  }

  /* Run after DOM is ready */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();
