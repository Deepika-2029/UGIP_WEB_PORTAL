/* [CMS] navbar */
(function() {
  'use strict';
  var _uid = 'cms-c-d7rxc4';

  function _cmsRun() {
    var $scope = document.querySelector('.' + _uid);
    if (!$scope) {
      // Element not in DOM yet — use MutationObserver (canvas iframe case)
      var _obs = new MutationObserver(function(_, o) {
        var el = document.querySelector('.' + _uid);
        if (el) { o.disconnect(); _execWith(el); }
      });
      _obs.observe(document.body || document.documentElement, { childList: true, subtree: true });
      return;
    }
    _execWith($scope);
  }

  function _execWith($scope) {
    /* ── scoped helpers ── */
    // Fallback to _uid-scoped document searches for elements hoisted out of $scope (e.g. modals)
    var $q  = function(sel) { return $scope.querySelector(sel) || document.querySelector('.' + _uid + ' ' + sel); };
    var $qa = function(sel) {
      var res = $scope.querySelectorAll(sel);
      if (res.length) return res;
      try { return document.querySelectorAll(sel.split(/,(?![^(]*\))/).map(function(s){ return '.' + _uid + ' ' + s.trim(); }).join(', ')); } catch(e) { return res; }
    };
    var $id = function(id)  { return $scope.querySelector('[id="' + id + '"]') || document.querySelector('.' + _uid + ' [id="' + id + '"]'); };
    /* ── component / section code ── */
    /* ═══════════════════════════════════════════════════════
   UGIP WEBSITE — nav.js
   Navigation interactions: mobile drawer, dropdown,
   scroll-hide header, active link detection
   ═══════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const header   = $id('siteHeader');
  const menuBtn  = $id('menuBtn');
  const navList  = $id('navList');
  const backdrop = $id('backdrop');
  if (!header || !menuBtn || !navList || !backdrop) return;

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

  menuBtn.addEventListener('click', () =>
    navList.classList.contains('open') ? closeDrawer() : openDrawer()
  );
  backdrop.addEventListener('click', closeDrawer);

  /* ── Mobile accordion dropdowns ── */
  navList.querySelectorAll('.has-drop').forEach(trigger => {
    trigger.addEventListener('click', function (e) {
      if (!mob()) return;
      e.preventDefault();
      e.stopPropagation();
      const drop   = this.closest('.drop-wrap').querySelector('.dropdown');
      const isOpen = drop.classList.contains('open');
      navList.querySelectorAll('.dropdown.open').forEach(d => d.classList.remove('open'));
      navList.querySelectorAll('.has-drop.drop-open').forEach(l => l.classList.remove('drop-open'));
      if (!isOpen) {
        drop.classList.add('open');
        this.classList.add('drop-open');
      }
    });
  });

  /* Close drawer when a nav link is clicked (mobile) */
  navList.querySelectorAll('a:not(.has-drop)').forEach(a => {
    a.addEventListener('click', () => { if (mob()) setTimeout(closeDrawer, 120); });
  });

  /* ── Scroll: scrolled class + hide/show on desktop ── */
  let lastY = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 10);
    if (!mob()) header.classList.toggle('hide', y > 100 && y > lastY);
    lastY = y;
  }, { passive: true });

  /* ── Active nav link detection based on pathname ── */
  const path = window.location.pathname.split('/').pop() || 'index.html';
  navList.querySelectorAll('a[href]').forEach(a => {
    const href = a.getAttribute('href').split('/').pop();
    if (href && href !== '#' && href === path) {
      a.classList.add('active');
    }
  });

  /* ── Keyboard: close on Escape ── */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeDrawer();
  });

})();
  const menuBtn = $id("menuBtn");
  const navList = $id("navList");

  menuBtn.addEventListener("click", () => {
    navList.classList.toggle("active");
  });
  }

  /* Safe deferred init: runs after DOM ready */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', _cmsRun);
  } else {
    /* DOM already ready — slight async tick so canvas.js renders first */
    setTimeout(_cmsRun, 0);
  }
})();

/* ═══════════════════════════════════════════════════════
   UGIP WEBSITE — shared.css
   Global resets, typography, layout utilities, page heroes
   All CSS vars are defined in nav.css (loaded first)
   ═══════════════════════════════════════════════════════ */

/* ═══════════════════════════════════════════
   UGIP SHARED CSS - Used by all inner pages
   (No header/footer styles included)
═══════════════════════════════════════════ */


*, *::before, *::after { margin:0; padding:0; box-sizing:border-box; }
html { scroll-behavior:smooth; }
body {
  font-family:'DM Sans', sans-serif;
  background:var(--sur-2);
  color:var(--text);
  overflow-x:hidden;
  -webkit-font-smoothing:antialiased;
}

/* ─── Typography ─── */
h1,h2,h3,h4,h5,h6 { font-family:'DM Sans', sans-serif; line-height:1.25; }
p { line-height:1.75; color:var(--text-s); }
a { color:var(--primary); text-decoration:none; transition:color var(--t); }
a:hover { color:var(--primary); }
img { max-width:100%; height:auto; display:block; }

/* ─── Container ─── */
.wrap { max-width:1320px; margin:0 auto; padding:0 24px; }
.wrap-sm { max-width:900px; margin:0 auto; padding:0 24px; }

/* ─── Page Hero ─── */
.page-hero {
  background: linear-gradient(135deg, var(--primary-d) 0%, var(--primary-2) 40%, var(--primary) 100%);
  padding: 64px 0 56px;
  position:relative; overflow:hidden;
}
.page-hero::before {
  content:'';
  position:absolute; inset:0; pointer-events:none;
  background: radial-gradient(circle at 70% 50%, rgba(26,92,58,.25) 0%, transparent 60%);
}
.page-hero::after {
  content:'';
  position:absolute; bottom:-2px; left:0; right:0; height:60px;
  background: var(--sur-2);
  clip-path: polygon(0 100%, 100% 100%, 100% 0);
}
.hero-breadcrumb {
  display:inline-flex; align-items:center; gap:7px;
  color:rgba(255,255,255,.65); font-size:.78rem; font-weight:500;
  background:rgba(255,255,255,.1); border:1px solid rgba(255,255,255,.15);
  border-radius:var(--r-lg); padding:6px 14px; margin-bottom:20px;
  transition:background var(--t), color var(--t);
}
.hero-breadcrumb:hover { background:rgba(255,255,255,.18); color:#fff; }
.page-hero h1 {
  font-size:clamp(1.8rem, 4vw, 2.8rem);
  font-weight:800; color:#fff; letter-spacing:-.02em; margin-bottom:12px;
}
.page-hero p {
  font-size:clamp(.9rem, 2vw, 1.1rem);
  color:rgba(255,255,255,.75); max-width:600px; line-height:1.65; margin:0;
}

/* ─── Section Titles ─── */
.sec-title {
  font-size:clamp(1.4rem, 3.5vw, 2rem);
  font-weight:700; color:var(--primary-d); letter-spacing:-.01em;
  padding-bottom:14px; margin-bottom:2rem; position:relative;
}
.sec-title::after {
  content:'';
  position:absolute; bottom:0; left:0;
  width:52px; height:3px; border-radius:2px;
  background: linear-gradient(90deg, var(--primary), var(--gold));
}
.sec-title.center { text-align:center; }
.sec-title.center::after { left:50%; transform:translateX(-50%); }

/* ─── Stat Cards ─── */
.stats-row {
  display:grid; grid-template-columns:repeat(auto-fit, minmax(160px, 1fr));
  gap:20px; margin:40px 0;
}
.stat-box {
  background:var(--white); border:1px solid var(--bdr);
  border-radius:var(--r-md); padding:28px 20px; text-align:center;
  box-shadow:var(--sh-xs); transition:transform var(--t), box-shadow var(--t);
}
.stat-box:hover { transform:translateY(-4px); box-shadow:var(--sh-md); }
.stat-num {
  font-family:'DM Sans', sans-serif; font-size:2.2rem;
  font-weight:800; color:var(--primary); line-height:1;
}
.stat-lbl { font-size:.82rem; font-weight:600; color:var(--text-s); margin-top:6px; text-transform:uppercase; letter-spacing:.05em; }

/* ─── Cards ─── */
.card-grid {
  display:grid; grid-template-columns:repeat(auto-fill, minmax(280px,1fr));
  gap:24px;
}
.card {
  background:var(--white); border:1px solid var(--bdr);
  border-radius:var(--r-md); overflow:hidden;
  box-shadow:var(--sh-xs); transition:transform var(--t), box-shadow var(--t);
}
.card:hover { transform:translateY(-5px); box-shadow:var(--sh-md); }
.card-body { padding:24px; }
.card-title { font-size:1.05rem; font-weight:700; color:var(--primary-d); margin-bottom:10px; }
.card-text { font-size:.9rem; color:var(--text-s); line-height:1.7; }

/* ─── Buttons ─── */
.btn-primary {
  display:inline-flex; align-items:center; gap:8px;
  background:var(--primary); color:#fff; font-weight:600;
  font-size:.9rem; padding:12px 24px; border-radius:var(--r-lg);
  border:none; cursor:pointer;
  box-shadow:var(--sh-b); transition:background var(--t), transform var(--t), box-shadow var(--t);
  text-decoration:none;
}
.btn-primary:hover { background:var(--primary); transform:translateY(-2px); box-shadow:0 8px 28px rgba(26,92,58,.45); color:#fff; }
.btn-outline {
  display:inline-flex; align-items:center; gap:8px;
  background:transparent; color:var(--primary); font-weight:600;
  font-size:.9rem; padding:11px 22px; border-radius:var(--r-lg);
  border:2px solid var(--primary); cursor:pointer;
  transition:background var(--t), color var(--t); text-decoration:none;
}
.btn-outline:hover { background:var(--primary); color:#fff; }
.btn-sm { padding:8px 18px; font-size:.82rem; }

/* ─── Tables ─── */
.table-wrap { overflow-x:auto; border-radius:var(--r-sm); border:1px solid var(--bdr); }
table { width:100%; border-collapse:collapse; background:var(--white); }
thead tr { background:var(--primary-d); }
thead th {
  color:#fff; font-family:'DM Sans', sans-serif;
  font-size:.8rem; font-weight:700; text-transform:uppercase;
  letter-spacing:.07em; padding:14px 16px; text-align:left;
}
tbody td { padding:13px 16px; border-bottom:1px solid var(--bdr); font-size:.88rem; color:var(--text-s); vertical-align:middle; }
tbody tr:last-child td { border-bottom:none; }
tbody tr:hover td { background:var(--primary-xl); }
tbody tr:nth-child(even) { background:var(--sur-3); }
tbody tr:nth-child(even):hover td { background:var(--primary-xl); }

/* ─── Badges ─── */
.badge {
  display:inline-block; padding:4px 12px; border-radius:20px;
  font-size:.72rem; font-weight:700; letter-spacing:.04em; text-transform:uppercase;
}
.badge-blue { background:var(--primary-xl); color:var(--primary); }
.badge-gold { background:#fef3c7; color:var(--gold-d); }
.badge-green { background:#d1fae5; color:#065f46; }
.badge-red { background:#fee2e2; color:#991b1b; }
.badge-navy { background:var(--primary-d); color:#fff; }

/* ─── Form Elements ─── */
.form-group { margin-bottom:20px; }
.form-label { display:block; font-size:.85rem; font-weight:600; color:var(--text); margin-bottom:8px; }
.form-control {
  width:100%; padding:11px 14px;
  border:1.5px solid var(--bdr); border-radius:var(--r-sm);
  font-family:inherit; font-size:.9rem; color:var(--text);
  background:var(--white); transition:border-color var(--t), box-shadow var(--t);
  outline:none;
}
.form-control:focus { border-color:var(--primary); box-shadow:0 0 0 3px rgba(26,92,58,.12); }
select.form-control { appearance:none; background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='%234a5568' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'/%3E%3C/svg%3E"); background-repeat:no-repeat; background-position:right 12px center; background-size:16px; padding-right:40px; }

/* ─── Accordion ─── */
.accordion { border:1px solid var(--bdr); border-radius:var(--r-md); overflow:hidden; }
.acc-item { border-bottom:1px solid var(--bdr); }
.acc-item:last-child { border-bottom:none; }
.acc-toggle {
  width:100%; background:var(--white); border:none; padding:18px 24px;
  display:flex; justify-content:space-between; align-items:center;
  font-family:'DM Sans', sans-serif; font-size:.95rem; font-weight:600;
  color:var(--primary-d); cursor:pointer; text-align:left;
  transition:background var(--t), color var(--t);
}
.acc-toggle:hover { background:var(--primary-xl); color:var(--primary); }
.acc-toggle.open { background:var(--primary-d); color:#fff; }
.acc-toggle .acc-icon { font-size:1.2rem; transition:transform var(--t); flex-shrink:0; margin-left:12px; }
.acc-toggle.open .acc-icon { transform:rotate(45deg); }
.acc-body { display:none; padding:20px 24px; background:var(--sur-2); border-top:1px solid var(--bdr); }
.acc-body.open { display:block; }

/* ─── Timeline ─── */
.timeline { position:relative; padding-left:40px; }
.timeline::before { content:''; position:absolute; left:12px; top:0; bottom:0; width:2px; background:var(--bdr); border-radius:2px; }
.tl-item { position:relative; margin-bottom:32px; }
.tl-item::before {
  content:''; position:absolute; left:-34px; top:6px;
  width:14px; height:14px; background:var(--primary); border-radius:50%;
  border:3px solid var(--white); box-shadow:0 0 0 2px var(--primary);
}
.tl-year { font-family:'DM Sans', sans-serif; font-size:.78rem; font-weight:800; color:var(--primary); text-transform:uppercase; letter-spacing:.1em; margin-bottom:4px; }
.tl-title { font-size:1rem; font-weight:700; color:var(--primary-d); margin-bottom:6px; }
.tl-body { font-size:.88rem; color:var(--text-s); line-height:1.7; }

/* ─── Vision-Mission Grid ─── */
.vm-grid { display:grid; grid-template-columns:repeat(auto-fit, minmax(300px,1fr)); gap:24px; }
.vm-card {
  background:var(--white); border:1px solid var(--bdr); border-radius:var(--r-md);
  padding:36px 28px; text-align:center; position:relative; overflow:hidden;
  box-shadow:var(--sh-xs);
}
.vm-card::before {
  content:''; position:absolute; top:0; left:0; right:0; height:4px;
  background:linear-gradient(90deg, var(--primary), var(--gold));
}
.vm-icon {
  width:64px; height:64px; border-radius:50%;
  background:var(--primary-xl); display:flex; align-items:center; justify-content:center;
  margin:0 auto 18px; font-size:1.8rem;
}
.vm-card h3 { font-size:1.2rem; font-weight:700; color:var(--primary-d); margin-bottom:12px; }
.vm-card p { font-size:.9rem; color:var(--text-s); line-height:1.75; }

/* ─── Info Cards ─── */
.info-card {
  background:var(--white); border:1px solid var(--bdr);
  border-radius:var(--r-md); padding:28px; display:flex; gap:20px; align-items:flex-start;
  box-shadow:var(--sh-xs); transition:transform var(--t), box-shadow var(--t);
}
.info-card:hover { transform:translateY(-4px); box-shadow:var(--sh-md); }
.info-icon {
  width:52px; height:52px; flex-shrink:0; border-radius:12px;
  background:var(--primary-xl); display:flex; align-items:center; justify-content:center;
  font-size:1.5rem; color:var(--primary);
}
.info-content h4 { font-size:.95rem; font-weight:700; color:var(--primary-d); margin-bottom:6px; }
.info-content p { font-size:.85rem; margin:0; line-height:1.65; }
.info-content a { color:var(--primary); font-weight:600; font-size:.85rem; }

/* ─── Section Padding ─── */
.sec { padding:72px 0; }
.sec-sm { padding:48px 0; }
.sec-alt { background:var(--white); }
.sec-dark { background:var(--primary-d); }
.sec-dark .sec-title { color:#fff; }
.sec-dark p { color:rgba(255,255,255,.72); }

/* ─── Filter Buttons ─── */
.filter-bar { display:flex; flex-wrap:wrap; gap:10px; margin-bottom:32px; }
.filter-tag {
  padding:8px 18px; border-radius:var(--r-lg); border:1.5px solid var(--bdr);
  background:var(--white); color:var(--text-s); font-size:.82rem; font-weight:600;
  cursor:pointer; transition:all var(--t);
}
.filter-tag:hover, .filter-tag.active { background:var(--primary); color:#fff; border-color:var(--primary); }

/* ─── Two-col layout ─── */
.two-col { display:grid; grid-template-columns:1fr 1fr; gap:40px; align-items:start; }
@media(max-width:768px){ .two-col { grid-template-columns:1fr; } }

/* ─── Gallery Grid ─── */
.gallery-grid { display:grid; grid-template-columns:repeat(auto-fill, minmax(260px,1fr)); gap:16px; }
.gallery-item { position:relative; border-radius:var(--r-sm); overflow:hidden; aspect-ratio:4/3; cursor:pointer; }
.gallery-item img { width:100%; height:100%; object-fit:cover; transition:transform .4s var(--ease); }
.gallery-item:hover img { transform:scale(1.07); }
.gallery-overlay {
  position:absolute; inset:0; background:rgba(15,58,36,.55);
  display:flex; flex-direction:column; justify-content:flex-end;
  padding:16px; opacity:0; transition:opacity var(--t);
}
.gallery-item:hover .gallery-overlay { opacity:1; }
.gallery-caption { color:#fff; font-size:.83rem; font-weight:600; }
.gallery-cat { font-size:.72rem; color:rgba(255,255,255,.7); }

/* ─── Responsive ─── */
@media(max-width:640px) {
  .page-hero { padding:44px 0 40px; }
  .sec { padding:48px 0; }
  .stats-row { grid-template-columns:repeat(2, 1fr); }
  .card-grid { grid-template-columns:1fr; }
}

/* ─── Nav-aware body padding ─── */
body {
  padding-top: 108px;
}
@media(max-width:991px) {
  body { padding-top: 64px; }
}

/* ─── Responsive helpers ─── */
@media(max-width:640px) {
  .wrap { padding: 0 16px; }
  .sec { padding: 40px 0; }
  .two-col { grid-template-columns: 1fr; gap:24px; }
  .vm-grid { grid-template-columns: 1fr; }
  .stats-row { grid-template-columns: repeat(2, 1fr); gap:14px; }
  .card-grid { grid-template-columns: 1fr; }
  .gallery-grid { grid-template-columns: repeat(2, 1fr); }
  .filter-bar { gap:8px; }
  .filter-tag { padding:6px 12px; font-size:.78rem; }
  .page-hero { padding: 40px 0 36px; }
  .page-hero h1 { font-size: 1.6rem; }
}
@media(max-width:400px) {
  .gallery-grid { grid-template-columns: 1fr; }
  .stats-row { grid-template-columns: 1fr; }
}

/* [CMS] footer */
(function() {
  'use strict';
  var _uid = 'cms-c-m8v7jr';

  function _cmsRun() {
    var $scope = document.querySelector('.' + _uid);
    if (!$scope) {
      // Element not in DOM yet — use MutationObserver (canvas iframe case)
      var _obs = new MutationObserver(function(_, o) {
        var el = document.querySelector('.' + _uid);
        if (el) { o.disconnect(); _execWith(el); }
      });
      _obs.observe(document.body || document.documentElement, { childList: true, subtree: true });
      return;
    }
    _execWith($scope);
  }

  function _execWith($scope) {
    /* ── scoped helpers ── */
    // Fallback to _uid-scoped document searches for elements hoisted out of $scope (e.g. modals)
    var $q  = function(sel) { return $scope.querySelector(sel) || document.querySelector('.' + _uid + ' ' + sel); };
    var $qa = function(sel) {
      var res = $scope.querySelectorAll(sel);
      if (res.length) return res;
      try { return document.querySelectorAll(sel.split(/,(?![^(]*\))/).map(function(s){ return '.' + _uid + ' ' + s.trim(); }).join(', ')); } catch(e) { return res; }
    };
    var $id = function(id)  { return $scope.querySelector('[id="' + id + '"]') || document.querySelector('.' + _uid + ' [id="' + id + '"]'); };
    /* ── component / section code ── */
    /* ═══════════════════════════════════════════════════════
   UGIP WEBSITE — footer.js
   Back-to-top button + footer interactions
   ═══════════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── Back To Top ── */
  const btt = $id('btt');
  if (btt) {
    window.addEventListener('scroll', () => {
      btt.classList.toggle('show', window.scrollY > 300);
    }, { passive: true });

    btt.addEventListener('click', () => {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ── Footer year auto-update ── */
  const yearEl = $id('footerYear');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ── Animate footer links on hover (already CSS) ──
     Nothing extra needed — CSS handles transform/color.
     This file exists so each page can import page-specific
     footer logic if needed in future. ── */

})();
  }

  /* Safe deferred init: runs after DOM ready */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', _cmsRun);
  } else {
    /* DOM already ready — slight async tick so canvas.js renders first */
    setTimeout(_cmsRun, 0);
  }
})();