/* ═══════════════════════════════════════════════════
   UGIP — labs.js  (page-specific interactions)
═══════════════════════════════════════════════════ */
(function() {
  'use strict';

document.querySelectorAll('.filter-tag').forEach(btn=>{
    btn.addEventListener('click',()=>{
      document.querySelectorAll('.filter-tag').forEach(b=>b.classList.remove('active')); btn.classList.add('active');
      const f=btn.dataset.f;
      document.querySelectorAll('#labGrid .lab-card').forEach(c=>{ c.style.display=(f==='all'||c.dataset.dept===f)?'block':'none'; });
    });
  });
  document.querySelectorAll('.lab-card').forEach(card=>{
    card.addEventListener('click',()=>{
      document.getElementById('mEmoji').textContent=card.dataset.emoji;
      document.getElementById('mLTitle').textContent=card.dataset.title;
      document.getElementById('mDeptName').textContent=card.dataset.deptName;
      document.getElementById('mLDesc').textContent=card.dataset.desc;
      document.getElementById('mEquip').textContent=card.dataset.equip;
      document.getElementById('mCap').textContent=card.dataset.capacity;
      document.getElementById('mSoft').textContent=card.dataset.software;
      document.getElementById('labModal').classList.add('active');
      document.body.style.overflow='hidden';
    });
  });
  function closeLab(){document.getElementById('labModal').classList.remove('active');document.body.style.overflow='';}
  document.getElementById('labModal').addEventListener('click',e=>{if(e.target===document.getElementById('labModal'))closeLab();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLab();});

})();

/* ── Inline scripts moved from HTML ── */
document.querySelectorAll('.filter-tag').forEach(btn=>{
    btn.addEventListener('click',()=>{
      document.querySelectorAll('.filter-tag').forEach(b=>b.classList.remove('active')); btn.classList.add('active');
      const f=btn.dataset.f;
      document.querySelectorAll('#labGrid .lab-card').forEach(c=>{ c.style.display=(f==='all'||c.dataset.dept===f)?'block':'none'; });
    });
  });
  document.querySelectorAll('.lab-card').forEach(card=>{
    card.addEventListener('click',()=>{
      document.getElementById('mEmoji').textContent=card.dataset.emoji;
      document.getElementById('mLTitle').textContent=card.dataset.title;
      document.getElementById('mDeptName').textContent=card.dataset.deptName;
      document.getElementById('mLDesc').textContent=card.dataset.desc;
      document.getElementById('mEquip').textContent=card.dataset.equip;
      document.getElementById('mCap').textContent=card.dataset.capacity;
      document.getElementById('mSoft').textContent=card.dataset.software;
      document.getElementById('labModal').classList.add('active');
      document.body.style.overflow='hidden';
    });
  });
  function closeLab(){document.getElementById('labModal').classList.remove('active');document.body.style.overflow='';}
  document.getElementById('labModal').addEventListener('click',e=>{if(e.target===document.getElementById('labModal'))closeLab();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeLab();});
