/* ═══════════════════════════════════════════════════
   UGIP — topper.js  (page-specific interactions)
═══════════════════════════════════════════════════ */
(function() {
  'use strict';

document.querySelectorAll('.topper-card').forEach(card=>{
    card.addEventListener('click',()=>{
      document.getElementById('mEmoji').textContent=card.dataset.emoji;
      document.getElementById('mDept').textContent=card.dataset.dept;
      const toppers=JSON.parse(card.dataset.toppers);
      const medalClasses=['rc1','rc2','rc3','rc-other','rc-other'];
      document.getElementById('mTopperList').innerHTML=toppers.map((t,i)=>`
        <li class="modal-topper-item">
          <div class="rank-circle ${medalClasses[i]}">${t.m}</div>
          <div class="topper-info">
            <div class="topper-name">${t.n}</div>
            <div class="topper-pct-wrap">
              <span class="topper-pct">${t.p}%</span>
              <div class="topper-bar"><div class="topper-fill" style="width:${t.p}%"></div></div>
            </div>
          </div>
        </li>`).join('');
      document.getElementById('topperModal').classList.add('active');
      document.body.style.overflow='hidden';
    });
  });
  function closeTopper(){document.getElementById('topperModal').classList.remove('active');document.body.style.overflow='';}
  document.getElementById('topperModal').addEventListener('click',e=>{if(e.target===document.getElementById('topperModal'))closeTopper();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeTopper();});

})();

/* ── Inline scripts moved from HTML ── */
document.querySelectorAll('.topper-card').forEach(card=>{
    card.addEventListener('click',()=>{
      document.getElementById('mEmoji').textContent=card.dataset.emoji;
      document.getElementById('mDept').textContent=card.dataset.dept;
      const toppers=JSON.parse(card.dataset.toppers);
      const medalClasses=['rc1','rc2','rc3','rc-other','rc-other'];
      document.getElementById('mTopperList').innerHTML=toppers.map((t,i)=>`
        <li class="modal-topper-item">
          <div class="rank-circle ${medalClasses[i]}">${t.m}</div>
          <div class="topper-info">
            <div class="topper-name">${t.n}</div>
            <div class="topper-pct-wrap">
              <span class="topper-pct">${t.p}%</span>
              <div class="topper-bar"><div class="topper-fill" style="width:${t.p}%"></div></div>
            </div>
          </div>
        </li>`).join('');
      document.getElementById('topperModal').classList.add('active');
      document.body.style.overflow='hidden';
    });
  });
  function closeTopper(){document.getElementById('topperModal').classList.remove('active');document.body.style.overflow='';}
  document.getElementById('topperModal').addEventListener('click',e=>{if(e.target===document.getElementById('topperModal'))closeTopper();});
  document.addEventListener('keydown',e=>{if(e.key==='Escape')closeTopper();});
