/* ═══════════════════════════════════════════════════
   UGIP — officestaff.js  (page-specific interactions)
═══════════════════════════════════════════════════ */
(function() {
  'use strict';

document.querySelectorAll('.filter-tag').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-tag').forEach(b=>b.classList.remove('active')); btn.classList.add('active');
      const cat=btn.dataset.cat;
      document.querySelectorAll('.staff-card').forEach(c=>{ c.style.display=(cat==='all'||c.dataset.cat===cat)?'block':'none'; });
    });
  });
  document.getElementById('staffGrid').addEventListener('click', e => {
    const c=e.target.closest('.staff-card'); if(!c) return;
    document.getElementById('mAv').textContent=c.dataset.initials;
    document.getElementById('mNm').textContent=c.dataset.name;
    document.getElementById('mDg').textContent=c.dataset.desg;
    document.getElementById('mTg').textContent=c.dataset.dept;
    document.getElementById('mDp').textContent=c.dataset.dept;
    document.getElementById('mEx').textContent=c.dataset.exp;
    document.getElementById('mEm').textContent=c.dataset.email;
    document.getElementById('theModal').classList.add('active');
    document.body.style.overflow='hidden';
  });
  function closeM(){ document.getElementById('theModal').classList.remove('active'); document.body.style.overflow=''; }
  document.getElementById('theModal').addEventListener('click',e=>{ if(e.target===document.getElementById('theModal')) closeM(); });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeM(); });

})();

/* ── Inline scripts moved from HTML ── */
document.querySelectorAll('.filter-tag').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-tag').forEach(b=>b.classList.remove('active')); btn.classList.add('active');
      const cat=btn.dataset.cat;
      document.querySelectorAll('.staff-card').forEach(c=>{ c.style.display=(cat==='all'||c.dataset.cat===cat)?'block':'none'; });
    });
  });
  document.getElementById('staffGrid').addEventListener('click', e => {
    const c=e.target.closest('.staff-card'); if(!c) return;
    document.getElementById('mAv').textContent=c.dataset.initials;
    document.getElementById('mNm').textContent=c.dataset.name;
    document.getElementById('mDg').textContent=c.dataset.desg;
    document.getElementById('mTg').textContent=c.dataset.dept;
    document.getElementById('mDp').textContent=c.dataset.dept;
    document.getElementById('mEx').textContent=c.dataset.exp;
    document.getElementById('mEm').textContent=c.dataset.email;
    document.getElementById('theModal').classList.add('active');
    document.body.style.overflow='hidden';
  });
  function closeM(){ document.getElementById('theModal').classList.remove('active'); document.body.style.overflow=''; }
  document.getElementById('theModal').addEventListener('click',e=>{ if(e.target===document.getElementById('theModal')) closeM(); });
  document.addEventListener('keydown',e=>{ if(e.key==='Escape') closeM(); });
