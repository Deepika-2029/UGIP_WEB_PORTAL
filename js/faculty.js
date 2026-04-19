/* ═══════════════════════════════════════════════════
   UGIP — faculty.js  (page-specific interactions)
═══════════════════════════════════════════════════ */
(function() {
  'use strict';

const BATCH = 10;
  let visibleCount = 0;
  let currentDept = 'all';

  const grid        = document.getElementById('facultyGrid');
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  const loadCount   = document.getElementById('loadCount');
  const modal       = document.getElementById('facultyModal');
  const modalClose  = document.getElementById('modalClose');

  function getFilteredCards() {
    return [...grid.querySelectorAll('.faculty-card')].filter(c =>
      currentDept === 'all' || c.dataset.dept === currentDept || c.dataset.dept === 'all'
    );
  }

  function applyVisibility() {
    grid.querySelectorAll('.faculty-card').forEach(c => c.style.display = 'none');
    const filtered = getFilteredCards();
    filtered.forEach((c, i) => { if (i < visibleCount) c.style.display = 'block'; });
    if (visibleCount >= filtered.length) {
      loadMoreBtn.classList.add('hide');
      loadCount.textContent = `✓ Showing all ${filtered.length} faculty members`;
    } else {
      loadMoreBtn.classList.remove('hide');
      loadCount.textContent = `Showing ${Math.min(visibleCount, filtered.length)} of ${filtered.length} — ${filtered.length - visibleCount} more`;
    }
  }

  visibleCount = BATCH;
  applyVisibility();

  loadMoreBtn.addEventListener('click', () => {
    const filtered = getFilteredCards();
    visibleCount = (visibleCount + BATCH >= filtered.length) ? filtered.length : visibleCount + BATCH;
    applyVisibility();
  });

  document.querySelectorAll('.filter-tag').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-tag').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentDept = btn.dataset.dept;
      visibleCount = BATCH;
      applyVisibility();
    });
  });

  grid.addEventListener('click', e => {
    const card = e.target.closest('.faculty-card');
    if (!card) return;
    document.getElementById('mAvatar').textContent  = card.dataset.initials || '??';
    document.getElementById('mName').textContent    = card.dataset.name     || '–';
    document.getElementById('mDesg').textContent    = card.dataset.desg     || '–';
    document.getElementById('mDeptTag').textContent = card.dataset.deptname || '–';
    document.getElementById('mQual').textContent    = card.dataset.qual     || '–';
    document.getElementById('mDept').textContent    = card.dataset.deptname || '–';
    document.getElementById('mExp').textContent     = card.dataset.exp      || '–';
    document.getElementById('mEmail').textContent   = card.dataset.email    || '–';
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  function closeModal() { modal.classList.remove('active'); document.body.style.overflow = ''; }
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

})();

/* ── Inline scripts moved from HTML ── */
const BATCH = 10;
  let visibleCount = 0;
  let currentDept = 'all';

  const grid        = document.getElementById('facultyGrid');
  const loadMoreBtn = document.getElementById('loadMoreBtn');
  const loadCount   = document.getElementById('loadCount');
  const modal       = document.getElementById('facultyModal');
  const modalClose  = document.getElementById('modalClose');

  function getFilteredCards() {
    return [...grid.querySelectorAll('.faculty-card')].filter(c =>
      currentDept === 'all' || c.dataset.dept === currentDept || c.dataset.dept === 'all'
    );
  }

  function applyVisibility() {
    grid.querySelectorAll('.faculty-card').forEach(c => c.style.display = 'none');
    const filtered = getFilteredCards();
    filtered.forEach((c, i) => { if (i < visibleCount) c.style.display = 'block'; });
    if (visibleCount >= filtered.length) {
      loadMoreBtn.classList.add('hide');
      loadCount.textContent = `✓ Showing all ${filtered.length} faculty members`;
    } else {
      loadMoreBtn.classList.remove('hide');
      loadCount.textContent = `Showing ${Math.min(visibleCount, filtered.length)} of ${filtered.length} — ${filtered.length - visibleCount} more`;
    }
  }

  visibleCount = BATCH;
  applyVisibility();

  loadMoreBtn.addEventListener('click', () => {
    const filtered = getFilteredCards();
    visibleCount = (visibleCount + BATCH >= filtered.length) ? filtered.length : visibleCount + BATCH;
    applyVisibility();
  });

  document.querySelectorAll('.filter-tag').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-tag').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      currentDept = btn.dataset.dept;
      visibleCount = BATCH;
      applyVisibility();
    });
  });

  grid.addEventListener('click', e => {
    const card = e.target.closest('.faculty-card');
    if (!card) return;
    document.getElementById('mAvatar').textContent  = card.dataset.initials || '??';
    document.getElementById('mName').textContent    = card.dataset.name     || '–';
    document.getElementById('mDesg').textContent    = card.dataset.desg     || '–';
    document.getElementById('mDeptTag').textContent = card.dataset.deptname || '–';
    document.getElementById('mQual').textContent    = card.dataset.qual     || '–';
    document.getElementById('mDept').textContent    = card.dataset.deptname || '–';
    document.getElementById('mExp').textContent     = card.dataset.exp      || '–';
    document.getElementById('mEmail').textContent   = card.dataset.email    || '–';
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });

  function closeModal() { modal.classList.remove('active'); document.body.style.overflow = ''; }
  modalClose.addEventListener('click', closeModal);
  modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
