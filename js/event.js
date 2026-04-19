/* ═══════════════════════════════════════════════════
   UGIP — event.js  (page-specific interactions)
═══════════════════════════════════════════════════ */
(function() {
  'use strict';

function filterEvents() {
  const status=document.getElementById('statusFilter').value;
  const type=document.getElementById('typeFilter').value;
  const q=document.getElementById('searchInput').value.toLowerCase();
  const cards=document.querySelectorAll('.event-card');
  let vis=0;
  cards.forEach(c=>{
    const ms=status==='all'||c.dataset.status===status;
    const mt=type==='all'||c.dataset.type===type;
    const mq=!q||c.dataset.title.includes(q)||c.innerText.toLowerCase().includes(q);
    c.style.display=(ms&&mt&&mq)?'block':'none';
    if(ms&&mt&&mq) vis++;
  });
  document.getElementById('noEvents').style.display=vis===0?'block':'none';
}
function resetFilters(){
  document.getElementById('statusFilter').value='all';
  document.getElementById('typeFilter').value='all';
  document.getElementById('searchInput').value='';
  filterEvents();
}
document.querySelectorAll('.event-card').forEach(card=>{
  card.addEventListener('click',()=>{
    document.getElementById('mBanner').style.background=card.dataset.bg;
    document.getElementById('mEmoji').textContent=card.dataset.emoji;
    const sb=document.getElementById('mStatusBadge');
    sb.textContent=card.dataset.eslabel; sb.className='modal-status-badge event-status '+card.dataset.esclass;
    const tb=document.getElementById('mTypeBadge');
    tb.textContent=card.dataset.etlabel; tb.className='event-type '+card.dataset.etclass;
    document.getElementById('mEvTitle').textContent=card.dataset.title.split(' ').map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(' ').replace(/-/g,' ');
    // get full title from the card's .event-title element
    document.getElementById('mEvTitle').textContent=card.querySelector('.event-title').textContent;
    document.getElementById('mEvDesc').textContent=card.dataset.desc;
    document.getElementById('mDate').textContent=card.dataset.date;
    document.getElementById('mVenue').textContent=card.dataset.venue;
    document.getElementById('mOrg').textContent=card.dataset.organizer;
    document.getElementById('evModal').classList.add('active');
    document.body.style.overflow='hidden';
  });
});
function closeEv(){document.getElementById('evModal').classList.remove('active');document.body.style.overflow='';}
document.getElementById('evModal').addEventListener('click',e=>{if(e.target===document.getElementById('evModal'))closeEv();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeEv();});

})();

/* ── Inline scripts moved from HTML ── */
function filterEvents() {
  const status=document.getElementById('statusFilter').value;
  const type=document.getElementById('typeFilter').value;
  const q=document.getElementById('searchInput').value.toLowerCase();
  const cards=document.querySelectorAll('.event-card');
  let vis=0;
  cards.forEach(c=>{
    const ms=status==='all'||c.dataset.status===status;
    const mt=type==='all'||c.dataset.type===type;
    const mq=!q||c.dataset.title.includes(q)||c.innerText.toLowerCase().includes(q);
    c.style.display=(ms&&mt&&mq)?'block':'none';
    if(ms&&mt&&mq) vis++;
  });
  document.getElementById('noEvents').style.display=vis===0?'block':'none';
}
function resetFilters(){
  document.getElementById('statusFilter').value='all';
  document.getElementById('typeFilter').value='all';
  document.getElementById('searchInput').value='';
  filterEvents();
}
document.querySelectorAll('.event-card').forEach(card=>{
  card.addEventListener('click',()=>{
    document.getElementById('mBanner').style.background=card.dataset.bg;
    document.getElementById('mEmoji').textContent=card.dataset.emoji;
    const sb=document.getElementById('mStatusBadge');
    sb.textContent=card.dataset.eslabel; sb.className='modal-status-badge event-status '+card.dataset.esclass;
    const tb=document.getElementById('mTypeBadge');
    tb.textContent=card.dataset.etlabel; tb.className='event-type '+card.dataset.etclass;
    document.getElementById('mEvTitle').textContent=card.dataset.title.split(' ').map(w=>w.charAt(0).toUpperCase()+w.slice(1)).join(' ').replace(/-/g,' ');
    // get full title from the card's .event-title element
    document.getElementById('mEvTitle').textContent=card.querySelector('.event-title').textContent;
    document.getElementById('mEvDesc').textContent=card.dataset.desc;
    document.getElementById('mDate').textContent=card.dataset.date;
    document.getElementById('mVenue').textContent=card.dataset.venue;
    document.getElementById('mOrg').textContent=card.dataset.organizer;
    document.getElementById('evModal').classList.add('active');
    document.body.style.overflow='hidden';
  });
});
function closeEv(){document.getElementById('evModal').classList.remove('active');document.body.style.overflow='';}
document.getElementById('evModal').addEventListener('click',e=>{if(e.target===document.getElementById('evModal'))closeEv();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeEv();});
