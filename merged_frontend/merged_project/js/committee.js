/* ═══════════════════════════════════════════════════
   UGIP — committee.js  (page-specific interactions)
   Add custom JS for this page below.
═══════════════════════════════════════════════════ */
(function() {
  'use strict';
  // Page-specific JS for: committee
})();

/* ── Inline scripts moved from HTML ── */
document.querySelectorAll('.cmt-card').forEach(card => {
    card.addEventListener('click', () => {
      document.getElementById('mIcon').textContent   = card.dataset.icon;
      document.getElementById('mCName').textContent  = card.dataset.cname;
      document.getElementById('mBadge').textContent  = card.dataset.badge;
      const members = JSON.parse(card.dataset.members);
      document.getElementById('mMemberList').innerHTML = members.map(m =>
        `<div class="modal-member-row"><span class="modal-member-name">${m.n}</span><span class="modal-member-role">${m.r}</span></div>`
      ).join('');
      document.getElementById('cmtModal').classList.add('active');
      document.body.style.overflow = 'hidden';
    });
  });
  function closeCmt(){ document.getElementById('cmtModal').classList.remove('active'); document.body.style.overflow=''; }
  document.getElementById('cmtModal').addEventListener('click', e=>{ if(e.target===document.getElementById('cmtModal')) closeCmt(); });
  document.addEventListener('keydown', e=>{ if(e.key==='Escape') closeCmt(); });
