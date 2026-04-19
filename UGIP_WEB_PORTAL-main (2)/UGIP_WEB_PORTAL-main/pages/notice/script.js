/* [CMS] navbar */
(function() {
  'use strict';
  var _uid = 'cms-c-0adlat';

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
    var $q  = function(sel) { return $scope.querySelector(sel); };
    var $qa = function(sel) { return $scope.querySelectorAll(sel); };
    var $id = function(id)  { return $scope.querySelector('[id="' + id + '"]') || null; };
    /* ── component / section code ── */
    (function(){
  'use strict';
  const header   = document.getElementById('siteHeader');
  const menuBtn  = document.getElementById('menuBtn');
  const navList  = document.getElementById('navList');
  const backdrop = document.getElementById('backdrop');
  const mob = () => window.innerWidth < 992;

  function open(){
    navList.classList.add('open'); backdrop.classList.add('show');
    menuBtn.classList.add('open'); menuBtn.setAttribute('aria-expanded','true');
    document.body.style.overflow = 'hidden';
  }
  function close(){
    navList.classList.remove('open'); backdrop.classList.remove('show');
    menuBtn.classList.remove('open'); menuBtn.setAttribute('aria-expanded','false');
    document.body.style.overflow = '';
    navList.querySelectorAll('.dropdown.open').forEach(d => d.classList.remove('open'));
    navList.querySelectorAll('.has-drop.drop-open').forEach(l => l.classList.remove('drop-open'));
  }

  menuBtn.addEventListener('click', () => navList.classList.contains('open') ? close() : open());
  backdrop.addEventListener('click', close);

  navList.querySelectorAll('.has-drop').forEach(t => {
    t.addEventListener('click', function(e){
      if(!mob()) return;
      e.preventDefault(); e.stopPropagation();
      const drop = this.closest('.drop-wrap').querySelector('.dropdown');
      const isOpen = drop.classList.contains('open');
      navList.querySelectorAll('.dropdown.open').forEach(d => d.classList.remove('open'));
      navList.querySelectorAll('.has-drop.drop-open').forEach(l => l.classList.remove('drop-open'));
      if(!isOpen){ drop.classList.add('open'); this.classList.add('drop-open'); }
    });
  });

  navList.querySelectorAll('a:not(.has-drop)').forEach(a => {
    a.addEventListener('click', () => { if(mob()) setTimeout(close, 120); });
  });

  let lastY = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 10);
    if(!mob()) header.classList.toggle('hide', y > 100 && y > lastY);
    lastY = y;
  }, { passive: true });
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

/* [CMS] notice */
(function() {
  'use strict';
  var _uid = 'cms-c-9iyncf';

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
    var $q  = function(sel) { return $scope.querySelector(sel); };
    var $qa = function(sel) { return $scope.querySelectorAll(sel); };
    var $id = function(id)  { return $scope.querySelector('[id="' + id + '"]') || null; };
    /* ── component / section code ── */
    const CFG = {
  URL: '/api/data/notices',
  KEY: '8ccab45fa9549e133ef420e8eb8dccf2985f8903ece66ded29aa662f4e0d3600',
  RECENT: 6,
  CACHE:  5 * 60 * 1000
};

/* stripe colour per category */
const STRIPE = {
  academic:'#3b82f6', exam:'#e74c3c', event:'#7c3aed',
  sports:'#059669',   holiday:'#d97706', workshop:'#ca8a04',
  scholarship:'#0d9488', hostel:'#db2777', research:'#475569',
  placement:'#ea580c', other:'#94a3b8'
};

let notices = [], currentNotice = null, isLoading = false, cacheAt = null;

/* ── init (scopeJS calls this at the right time — no DOMContentLoaded needed) ── */
// $scope, $q, $qa, $id are injected by the scopeJS wrapper
load();

const _refreshBtn = $q('.nb-rbtn');
if (_refreshBtn) _refreshBtn.addEventListener('click', () => load(true));

const _dlBtn = document.querySelector('.' + _uid + ' .nb-btn-dl');
if (_dlBtn) _dlBtn.addEventListener('click', () => download().catch(console.error));

/* sticky toolbar */
const _tb = $q('.nb-toolbar');
if (_tb) new IntersectionObserver(([e]) => _tb.classList.toggle('stuck', e.intersectionRatio < 1), {threshold:[1]}).observe(_tb);

/* ── fetch ── */
async function load(force = false) {
  if (isLoading) return;
  if (!force && cacheAt && Date.now() - cacheAt < CFG.CACHE) return;
  isLoading = true;
  setRefreshState(true);
  showSkeleton();

  try {
    const r = await fetchWithTimeout(`${CFG.URL}?key=${CFG.KEY}`, 10000);
    if (!r.ok) throw new Error(`HTTP ${r.status}`);
    const json = await r.json();
    const raw  = Array.isArray(json) ? json : (json.data || []);

    notices = raw
      .filter(n => n.title && n.title !== 'Untitled Notice' && isValidDate(n.date))
      .map((n, i) => ({
        id:           n.id ?? i,
        title:        n.title,
        category:     (n.category || 'other').toLowerCase(),
        publishedBy:  n.published_by || n.publishedBy || 'Administration',
        date:         n.date,
        document_name: n.document_name || null,
        document_type: n.document_type ? n.document_type.toLowerCase() : null,
        document_url:  n.document_url  || null,
        hasDoc:        !!(n.document_name || n.document_url),
        isRecent:      i < CFG.RECENT,
      }))
      .sort((a, b) => new Date(b.date) - new Date(a.date));

    cacheAt = Date.now();
    renderFilters();
    renderCards(notices);
    updateStats();

  } catch(e) {
    showError(e.name === 'AbortError' ? 'Request timed out.' : e.message);
  }

  isLoading = false;
  setRefreshState(false);
}

function fetchWithTimeout(url, ms) {
  const ctrl = new AbortController();
  setTimeout(() => ctrl.abort(), ms);
  return fetch(url, { signal: ctrl.signal, headers: { Accept: 'application/json' }});
}

/* ── stats ── */
function updateStats() {
  count($q('.nb-stat:nth-child(1) .nb-stat-n'), notices.length);
  count($q('.nb-stat:nth-child(2) .nb-stat-n'), notices.filter(n => n.isRecent).length);
}
function count(el, target) {
  if (!el) return;
  let v = 0;
  const t = setInterval(() => { el.textContent = (v = Math.min(v + Math.ceil(target / 20), target)); if (v >= target) clearInterval(t); }, 40);
}

/* ── filters ── */
function renderFilters() {
  const cats = ['all', ...new Set(notices.map(n => n.category).filter(c => c !== 'other').sort())];
  const wrap = $q('.nb-filters');
  if (!wrap) return;
  wrap.innerHTML = cats.map(c => {
    const cnt = c === 'all' ? notices.length : notices.filter(n => n.category === c).length;
    const lbl = c === 'all' ? 'All' : c[0].toUpperCase() + c.slice(1);
    return `<button class="nb-fbtn${c==='all'?' active':''}" data-c="${c}">${lbl}<span class="nb-cnt">${cnt}</span></button>`;
  }).join('');
  wrap.querySelectorAll('.nb-fbtn').forEach(b => b.addEventListener('click', () => filter(b.dataset.c)));
}

function filter(cat) {
  $qa('.nb-fbtn').forEach(b => b.classList.toggle('active', b.dataset.c === cat));
  const list = cat === 'all' ? notices : notices.filter(n => n.category === cat);
  const g = $q('.nb-grid');
  if (!g) return;
  g.style.cssText = 'opacity:0;transform:translateY(6px);';
  setTimeout(() => {
    renderCards(list);
    g.style.cssText = 'transition:opacity .2s,transform .2s;opacity:1;transform:translateY(0);';
    setTimeout(() => g.style.cssText = '', 220);
  }, 140);
}

/* ── render cards ── */
function renderCards(list) {
  const g = $q('.nb-grid');
  if (!g) return;
  if (!list.length) { showEmpty(); return; }
  g.innerHTML = list.map((n, i) => cardHTML(n, i)).join('');
  /* bind events */
  g.querySelectorAll('.nb-title.click, .nb-dpill').forEach(el => {
    const notice = notices.find(x => String(x.id) === el.dataset.id);
    if (notice) el.addEventListener('click', e => { e.stopPropagation(); openModal(notice); });
  });
}

function cardHTML(n, i) {
  const cat   = n.category;
  const stripe = STRIPE[cat] || STRIPE.other;
  const lbl    = cat[0].toUpperCase() + cat.slice(1);
  const dpill  = n.hasDoc ? docPill(n) : '';
  const tclass = n.hasDoc ? 'nb-title click' : 'nb-title';
  return `
  <div class="nb-card" style="animation-delay:${i*.04}s">
    <div class="nb-stripe" style="--sc:${stripe}"></div>
    ${n.isRecent ? '<div class="nb-ribbon">New</div>' : ''}
    <div class="nb-body">
      <div class="nb-meta">
        <span class="nb-chip c-${cat}">${lbl}</span>
        ${dpill}
      </div>
      <p class="${tclass}" data-id="${n.id}">${esc(n.title)}</p>
    </div>
    <div class="nb-foot">
      <div class="nb-pub">By&nbsp;<strong>${esc(n.publishedBy)}</strong></div>
      <div class="nb-date">
        <span class="mo">${fMon(n.date)}</span>
        <span class="dy">${fDay(n.date)}</span>
        <span class="yr">${fYr(n.date)}</span>
      </div>
    </div>
  </div>`;
}

function docPill(n) {
  const t = n.document_type || '';
  const cls  = t === 'pdf' ? 'pdf' : ['doc','docx'].includes(t) ? 'docx' : 'file';
  const icon = t === 'pdf' ? 'bi-file-pdf-fill' : ['doc','docx'].includes(t) ? 'bi-file-word-fill' : 'bi-file-earmark-fill';
  return `<span class="nb-dpill ${cls}" data-id="${n.id}"><i class="bi ${icon}"></i>${(t||'doc').toUpperCase()}</span>`;
}

/* ── modal ── */
function openModal(n) {
  currentNotice = n;

  // The modal has been hoisted to the document.body by the PHP engine to fix stacking bugs,
  // but it is wrapped in an element with our unique ID so CSS/JS scoping still works.
  var modalEl = document.querySelector('.' + _uid + ' .nb-modal');
  if (!modalEl) return;

  const mTitle = modalEl.querySelector('.nb-mntitle');
  if (mTitle) mTitle.textContent = n.title;
  const opts = modalEl.querySelector('.modal-body > div:last-child');
  if (!opts) return;
  if (!n.document_url && !n.document_name) {
    opts.innerHTML = `<div class="alert alert-info rounded-3"><i class="bi bi-info-circle me-2"></i>No documents attached.</div>`;
  } else {
    const t   = n.document_type || '';
    const cls  = t==='pdf'?'pdf':['doc','docx'].includes(t)?'docx':'file';
    const icon = t==='pdf'?'bi-file-pdf-fill':['doc','docx'].includes(t)?'bi-file-word-fill':'bi-file-earmark-fill';
    opts.innerHTML = `
      <div class="nb-ditem">
        <div class="nb-dico ${cls}"><i class="bi ${icon}"></i></div>
        <div>
          <div class="nb-dname">${esc(n.document_name || 'Document')}</div>
          <div class="nb-dtype">${t ? t.toUpperCase() : 'FILE'} &nbsp;·&nbsp; Click Download to save</div>
        </div>
      </div>`;
  }
  new bootstrap.Modal(modalEl).show();
}

/* ── download ── */
async function download() {
  if (!currentNotice?.document_url) { toast('No file attached.', 'danger'); return; }
  const n    = currentNotice;
  const url  = n.document_url.startsWith('http') ? n.document_url : location.origin + n.document_url;
  const ext  = n.document_type ? `.${n.document_type}` : '';
  const name = (n.document_name?.includes('.') ? n.document_name : `${n.document_name}${ext}`) || 'document';

  // Modal was hoisted to body, so find it via the component ID scope
  var hideModal = document.querySelector('.' + _uid + ' .nb-modal');
  if (hideModal) bootstrap.Modal.getInstance(hideModal)?.hide();
  toast('Preparing download…', 'primary');

  try {
    const res = await fetch(url, { cache: 'no-cache' });
    if (!res.ok) throw new Error();
    const a = Object.assign(document.createElement('a'), { href: URL.createObjectURL(await res.blob()), download: name, style: 'display:none' });
    document.body.appendChild(a); a.click();
    setTimeout(() => { a.remove(); URL.revokeObjectURL(a.href); }, 200);
    toast(`"${name}" started ✓`, 'success');
  } catch {
    window.open(url, '_blank', 'noopener');
    toast('Opening in new tab…', 'secondary');
  }
}

/* ── skeletons ── */
function showSkeleton() {
  const g = $q('.nb-grid');
  if (!g) return;
  g.innerHTML = Array.from({length:6}, (_,i) => `
    <div class="nb-skel" style="animation-delay:${i*.06}s">
      <div style="height:3px;background:#e2e8f0;"></div>
      <div style="padding:16px 16px 12px;">
        <div class="nb-sline" style="width:55%;margin-bottom:9px;"></div>
        <div class="nb-sline" style="width:90%;margin-bottom:6px;"></div>
        <div class="nb-sline" style="width:70%;"></div>
      </div>
      <div style="height:1px;background:#f1f5f9;margin:0 16px;"></div>
      <div style="padding:9px 16px 13px;display:flex;justify-content:space-between;align-items:center;">
        <div class="nb-sline" style="width:40%;height:10px;"></div>
        <div class="nb-sline" style="width:50px;height:36px;border-radius:10px;"></div>
      </div>
    </div>`).join('');
}

function showEmpty() {
  const g = $q('.nb-grid');
  if (!g) return;
  g.innerHTML = `
    <div class="nb-empty">
      <div class="nb-empty-ico"><i class="bi bi-inbox" style="color:#cbd5e1;"></i></div>
      <h5>No notices found</h5>
      <p>Check back later or try refreshing.</p>
      <button onclick="load(true)" class="nb-fbtn active mt-2" style="margin:0 auto;">
        <i class="bi bi-arrow-repeat"></i> Try Again
      </button>
    </div>`;
}

function showError(msg) {
  const g = $q('.nb-grid');
  if (!g) return;
  g.innerHTML = `
    <div class="nb-empty">
      <div class="nb-empty-ico"><i class="bi bi-exclamation-triangle" style="color:#fca5a5;"></i></div>
      <h5 style="color:#dc2626;">Failed to Load</h5>
      <p>${esc(msg)}</p>
      <button onclick="load(true)" class="nb-fbtn active mt-2" style="margin:0 auto;">
        <i class="bi bi-arrow-repeat"></i> Retry
      </button>
    </div>`;
  isLoading = false; setRefreshState(false);
}

/* ── helpers ── */
function setRefreshState(on) {
  const btn = $q('.nb-rbtn');
  const ico = $q('.nb-rbtn i');
  if (!btn || !ico) return;
  btn.disabled = on;
  ico.className = on ? 'bi bi-arrow-repeat spin' : 'bi bi-arrow-repeat';
}

function isValidDate(d) { return d && !isNaN(new Date(d).getTime()); }
function fMon(d){ try{ return new Date(d).toLocaleDateString('en-US',{month:'short'}); }catch{ return '---'; }}
function fDay(d){ try{ return new Date(d).getDate(); }catch{ return '--'; }}
function fYr(d) { try{ return new Date(d).getFullYear(); }catch{ return '----'; }}
function esc(s) { const d=document.createElement('div'); d.textContent=String(s??''); return d.innerHTML; }

function toast(msg, type='primary') {
  let tc = document.getElementById('toastCon');
  if (!tc) {
    tc = Object.assign(document.createElement('div'), {id:'toastCon'});
    Object.assign(tc.style, {position:'fixed',bottom:'20px',right:'20px',zIndex:'9999',display:'flex',flexDirection:'column',gap:'8px'});
    document.body.appendChild(tc);
  }
  const id = 'toast-' + Date.now();
  tc.insertAdjacentHTML('beforeend', `
    <div id="${id}" class="toast align-items-center text-white bg-${type} border-0" data-bs-autohide="true" data-bs-delay="3000" style="border-radius:10px;min-width:240px;">
      <div class="d-flex">
        <div class="toast-body">${esc(msg)}</div>
        <button type="button" class="btn-close btn-close-white me-2 m-auto" data-bs-dismiss="toast"></button>
      </div>
    </div>`);
  const el = document.getElementById(id);
  new bootstrap.Toast(el).show();
  el.addEventListener('hidden.bs.toast', () => el.remove());
}
  }

  /* Safe deferred init: runs after DOM ready */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', _cmsRun);
  } else {
    /* DOM already ready — slight async tick so canvas.js renders first */
    setTimeout(_cmsRun, 0);
  }
})();

/* [CMS] footer */
(function() {
  'use strict';
  var _uid = 'cms-c-wory71';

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
    var $q  = function(sel) { return $scope.querySelector(sel); };
    var $qa = function(sel) { return $scope.querySelectorAll(sel); };
    var $id = function(id)  { return $scope.querySelector('[id="' + id + '"]') || null; };
    /* ── component / section code ── */
    (function(){
  const btt = document.getElementById('btt');
  window.addEventListener('scroll', function(){
    btt.classList.toggle('show', window.scrollY > 300);
  }, {passive: true});
  btt.addEventListener('click', function(){
    window.scrollTo({top: 0, behavior: 'smooth'});
  });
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