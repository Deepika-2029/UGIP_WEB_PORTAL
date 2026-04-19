/* ═══════════════════════════════════════════════════
   UGIP — placement.js  (page-specific interactions)
   Add custom JS for this page below.
═══════════════════════════════════════════════════ */
(function() {
  'use strict';
  // Page-specific JS for: placement
})();

/* ── Inline scripts moved from HTML ── */
document.querySelectorAll('.company-logo').forEach(card=>{
    card.addEventListener('click',()=>{
      document.getElementById('mCoIcon').textContent=card.dataset.icon;
      document.getElementById('mCoName').textContent=card.dataset.name;
      document.getElementById('mCoSector').textContent=card.dataset.sector;
      document.getElementById('mDepts').textContent=card.dataset.depts;
      document.getElementById('mRoles').textContent=card.dataset.roles;
      document.getElementById('mPkg').textContent=card.dataset.package;
      document.getElementById('mVisits').textContent=card.dataset.visits;
      document.getElementById('coModal').classList.add('active');
      document.body.style.overflow='hidden';
    });
  });
  function closeCo(){document.getElementById('coModal').classList.remove('active');document.body.style.overflow='';}
  document.getElementById('coModal').addEventListener('click',e=>{if(e.target===document.getElementById('coModal'))closeCo();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeCo();});
