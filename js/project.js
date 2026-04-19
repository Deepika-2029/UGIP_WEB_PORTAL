/* ═══════════════════════════════════════════════════
   UGIP — project.js  (page-specific interactions)
   Add custom JS for this page below.
═══════════════════════════════════════════════════ */
(function() {
  'use strict';
  // Page-specific JS for: project
})();

/* ── Inline scripts moved from HTML ── */
document.querySelectorAll('.proj-card').forEach(card=>{
    card.addEventListener('click',()=>{
      document.getElementById('mBanner').style.background=card.dataset.bg;
      document.getElementById('mEmoji').textContent=card.dataset.emoji;
      document.getElementById('mPTitle').textContent=card.dataset.title;
      document.getElementById('mByText').textContent=card.dataset.by;
      document.getElementById('mDesc').textContent=card.dataset.desc;
      document.getElementById('mGuide').textContent=card.dataset.guide;
      document.getElementById('mYear').textContent=card.dataset.year;
      const tags=card.dataset.tags.split(',');
      document.getElementById('mTags').innerHTML=tags.map(t=>`<span class="modal-tag">${t.trim()}</span>`).join('');
      document.getElementById('projModal').classList.add('active');
      document.body.style.overflow='hidden';
    });
  });
  function closeProj(){document.getElementById('projModal').classList.remove('active');document.body.style.overflow='';}
  document.getElementById('projModal').addEventListener('click',e=>{if(e.target===document.getElementById('projModal'))closeProj();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeProj();});
