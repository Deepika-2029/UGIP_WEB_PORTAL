/* ═══════════════════════════════════════════════════
   UGIP — gallery.js  (Pinterest Masonry)
═══════════════════════════════════════════════════ */
(function () {
  'use strict';

  /* ── Data: all gallery items ── */
  const ITEMS = [
    // CAMPUS
    { src:'images/frontclg.JPG',    thumb:'images/frontclg.JPG',    title:'Front View – Main Building',   cat:'campus',    tall:false },
    { src:'images/clgimg.JPG',      thumb:'images/clgimg.JPG',      title:'UGIP Campus',                   cat:'campus',    tall:true  },
    { src:'images/back clg.JPG',    thumb:'images/back clg.JPG',    title:'Campus – Back View',            cat:'campus',    tall:false },
    { src:'images/back clg1.JPG',   thumb:'images/back clg1.JPG',   title:'Campus Rear Side',              cat:'campus',    tall:true  },
    { src:'images/clg pic.jpg',     thumb:'images/clg pic.jpg',     title:'Campus View',                   cat:'campus',    tall:false },
    { src:'images/clg pic 2.jpg',   thumb:'images/clg pic 2.jpg',   title:'College Premises',              cat:'campus',    tall:false },
    { src:'images/clg pic 3.jpg',   thumb:'images/clg pic 3.jpg',   title:'UGIP Grounds',                  cat:'campus',    tall:true  },
    { src:'images/gpn.JPG',         thumb:'images/gpn.JPG',         title:'GPN Block',                     cat:'campus',    tall:false },
    { src:'images/glh 1.jpg',       thumb:'images/glh 1.jpg',       title:'Lecture Hall',                  cat:'campus',    tall:false },
    { src:'images/glh 2.jpg',       thumb:'images/glh 2.jpg',       title:'Lecture Hall – Interior',       cat:'campus',    tall:true  },
    { src:'images/library1.JPG',    thumb:'images/library1.JPG',    title:'Central Library',               cat:'campus',    tall:false },
    { src:'images/lcollection1.jpg',thumb:'images/lcollection1.jpg',title:'Library Collection',            cat:'campus',    tall:true  },
    { src:'images/digital library.JPG',thumb:'images/digital library.JPG',title:'Digital Library',       cat:'campus',    tall:false },
    { src:'images/HOSTEL.jpg',      thumb:'images/HOSTEL.jpg',      title:'Hostel Block',                  cat:'campus',    tall:false },
    { src:'images/boyhostel.jpg',   thumb:'images/boyhostel.jpg',   title:'Boys Hostel',                   cat:'campus',    tall:true  },
    { src:'images/girlshostel.jpg', thumb:'images/girlshostel.jpg', title:'Girls Hostel',                  cat:'campus',    tall:false },
    { src:'images/mess.jpg',        thumb:'images/mess.jpg',        title:'Hostel Mess',                   cat:'campus',    tall:false },
    { src:'images/IMG_0707.JPG',    thumb:'images/IMG_0707.JPG',    title:'Campus Life',                   cat:'campus',    tall:true  },
    // ACADEMICS
    { src:'images/it lab 1.jpg',    thumb:'images/it lab 1.jpg',    title:'IT Laboratory 1',               cat:'academics', tall:false },
    { src:'images/it lab 3.jpg',    thumb:'images/it lab 3.jpg',    title:'IT Laboratory 2',               cat:'academics', tall:true  },
    { src:'images/it lab 5.jpg',    thumb:'images/it lab 5.jpg',    title:'IT Laboratory 3',               cat:'academics', tall:false },
    { src:'images/it lab 7.jpg',    thumb:'images/it lab 7.jpg',    title:'IT Laboratory 4',               cat:'academics', tall:false },
    { src:'images/it lab 9.jpg',    thumb:'images/it lab 9.jpg',    title:'IT Laboratory 5',               cat:'academics', tall:true  },
    { src:'images/it lab 13.jpg',   thumb:'images/it lab 13.jpg',   title:'IT Laboratory 6',               cat:'academics', tall:false },
    { src:'images/pgdca lab 1.jpg', thumb:'images/pgdca lab 1.jpg', title:'PGDCA Lab',                     cat:'academics', tall:false },
    { src:'images/electroniclab.jpg',thumb:'images/electroniclab.jpg',title:'Electronics Lab',             cat:'academics', tall:true  },
    { src:'images/electrical 5.jpg',thumb:'images/electrical 5.jpg',title:'Electrical Lab',                cat:'academics', tall:false },
    { src:'images/smart class 2.jpg',thumb:'images/smart class 2.jpg',title:'Smart Classroom',             cat:'academics', tall:false },
    { src:'images/interative room.JPG',thumb:'images/interative room.JPG',title:'Interactive Room',        cat:'academics', tall:true  },
    { src:'images/digital2.jpg',    thumb:'images/digital2.jpg',    title:'Digital Lab',                   cat:'academics', tall:false },
    { src:'images/drawing room.JPG',thumb:'images/drawing room.JPG',title:'Drawing Room',                  cat:'academics', tall:false },
    { src:'images/pharmacy.jpg',    thumb:'images/pharmacy.jpg',    title:'Pharmacy Lab',                  cat:'academics', tall:true  },
    // WORKSHOPS
    { src:'images/mechworkshop.JPG',thumb:'images/mechworkshop.JPG',title:'Mechanical Workshop',           cat:'workshops', tall:false },
    { src:'images/workshop.JPG',    thumb:'images/workshop.JPG',    title:'Main Workshop',                 cat:'workshops', tall:false },
    { src:'images/fittingworkshop.JPG',thumb:'images/fittingworkshop.JPG',title:'Fitting Workshop',        cat:'workshops', tall:true  },
    { src:'images/welding.JPG',     thumb:'images/welding.JPG',     title:'Welding Workshop',              cat:'workshops', tall:false },
    { src:'images/plastic moulding.JPG',thumb:'images/plastic moulding.JPG',title:'Plastic Moulding',      cat:'workshops', tall:false },
    { src:'images/smity.jpeg',      thumb:'images/smity.jpeg',      title:'Smithy Workshop',               cat:'workshops', tall:true  },
    { src:'images/sheetmetal.jpeg', thumb:'images/sheetmetal.jpeg', title:'Sheet Metal Workshop',          cat:'workshops', tall:false },
    { src:'images/cad1.jpeg',       thumb:'images/cad1.jpeg',       title:'CAD Lab',                       cat:'workshops', tall:false },
    { src:'images/robotics2.jpeg',  thumb:'images/robotics2.jpeg',  title:'Robotics Lab',                  cat:'workshops', tall:true  },
    { src:'images/iot.jpeg',        thumb:'images/iot.jpeg',        title:'IoT Lab',                       cat:'workshops', tall:false },
    // EVENTS
    { src:'images/seminar pic 2.jpg',thumb:'images/seminar pic 2.jpg',title:'Seminar',                     cat:'events',    tall:true  },
    { src:'images/seminar pic 5.jpg',thumb:'images/seminar pic 5.jpg',title:'Technical Seminar',           cat:'events',    tall:false },
    { src:'images/seminar pic 6.jpg',thumb:'images/seminar pic 6.jpg',title:'Workshop Event',              cat:'events',    tall:false },
    { src:'images/freshers2.jpg',   thumb:'images/freshers2.jpg',   title:'Freshers Party',                cat:'events',    tall:true  },
    { src:'images/CULTURAL.jpg',    thumb:'images/CULTURAL.jpg',    title:'Cultural Program',              cat:'events',    tall:false },
    { src:'images/ncc2.jpeg',       thumb:'images/ncc2.jpeg',       title:'NCC Parade',                    cat:'events',    tall:false },
    // SPORTS
    { src:'images/GAMES.jpg',       thumb:'images/GAMES.jpg',       title:'Sports Day',                    cat:'sports',    tall:true  },
    { src:'images/volleyball court.JPG',thumb:'images/volleyball court.JPG',title:'Volleyball Court',      cat:'sports',    tall:false },
    { src:'images/volleyball.jpeg', thumb:'images/volleyball.jpeg', title:'Volleyball Match',              cat:'sports',    tall:false },
    { src:'images/ncc1.jpeg',       thumb:'images/ncc1.jpeg',       title:'NCC Activities',                cat:'sports',    tall:true  },
  ];

  const CATS = {
    all:       { label:'All',          icon:'🏛️' },
    campus:    { label:'Campus',       icon:'🏫' },
    academics: { label:'Academics',    icon:'📚' },
    workshops: { label:'Workshops',    icon:'🔧' },
    events:    { label:'Events',       icon:'🎉' },
    sports:    { label:'Sports',       icon:'🏆' },
  };

  let currentCat = 'all';
  let currentIdx = 0;
  let visibleItems = [];

  /* ── Build filter bar ── */
  const filterInner = document.querySelector('.filter-inner');
  Object.entries(CATS).forEach(([key, val]) => {
    const count = key === 'all' ? ITEMS.length : ITEMS.filter(i => i.cat === key).length;
    const btn = document.createElement('button');
    btn.className = 'filter-tag' + (key === 'all' ? ' active' : '');
    btn.dataset.cat = key;
    btn.innerHTML = `${val.icon} ${val.label} <span class="ft-count">${count}</span>`;
    btn.addEventListener('click', () => applyFilter(key));
    filterInner.appendChild(btn);
  });

  /* ── Build masonry grid ── */
  const grid = document.getElementById('masonryGrid');
  const countEl = document.getElementById('galCount');
  const noResults = document.querySelector('.no-results');
  const loadMoreBtn = document.getElementById('loadMoreBtn');

  const BATCH = 20;
  let rendered = 0;

  function buildCard(item, idx) {
    const div = document.createElement('div');
    div.className = 'masonry-item';
    div.dataset.cat = item.cat;
    div.dataset.idx = idx;
    div.style.animationDelay = ((idx % BATCH) * 30) + 'ms';

    div.innerHTML = `
      <img src="${item.thumb}" alt="${item.title}" loading="lazy" onerror="this.parentElement.style.display='none'">
      <div class="m-actions">
        <button class="m-action-btn save-btn" title="View full">
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M15 3h6v6"/><path d="M10 14L21 3"/><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 0 0 2H7"/></svg>
          View
        </button>
        <button class="m-action-btn" title="Share" onclick="event.stopPropagation()">
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/><line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/></svg>
        </button>
      </div>
      <div class="m-overlay">
        <div class="m-cat-badge">${CATS[item.cat].icon} ${CATS[item.cat].label}</div>
        <div class="m-title">${item.title}</div>
      </div>
    `;

    div.addEventListener('click', (e) => {
      if (e.target.closest('.m-action-btn') && !e.target.closest('.save-btn')) return;
      openLightbox(idx);
    });

    return div;
  }

  function getFiltered() {
    return ITEMS.filter(i => currentCat === 'all' || i.cat === currentCat);
  }

  function renderBatch(items, startAt) {
    const end = Math.min(startAt + BATCH, items.length);
    for (let i = startAt; i < end; i++) {
      grid.appendChild(buildCard(items[i], ITEMS.indexOf(items[i])));
    }
    return end;
  }

  function applyFilter(cat) {
    currentCat = cat;
    document.querySelectorAll('.filter-tag').forEach(b => {
      b.classList.toggle('active', b.dataset.cat === cat);
    });
    grid.innerHTML = '';
    rendered = 0;

    const filtered = getFiltered();
    visibleItems = filtered;

    if (filtered.length === 0) {
      noResults.classList.add('show');
      loadMoreBtn.style.display = 'none';
      countEl.innerHTML = '<strong>0</strong> photos';
      return;
    }
    noResults.classList.remove('show');
    countEl.innerHTML = `<strong>${filtered.length}</strong> photo${filtered.length !== 1 ? 's' : ''}`;
    rendered = renderBatch(filtered, 0);
    loadMoreBtn.style.display = rendered < filtered.length ? 'inline-flex' : 'none';
  }

  /* Load more */
  if (loadMoreBtn) {
    loadMoreBtn.addEventListener('click', () => {
      const filtered = getFiltered();
      rendered = renderBatch(filtered, rendered);
      if (rendered >= filtered.length) loadMoreBtn.style.display = 'none';
    });
  }

  /* Initial render */
  applyFilter('all');

  /* ═══ LIGHTBOX ═══ */
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lbImg');
  const lbTitle = document.getElementById('lbTitle');
  const lbCat = document.getElementById('lbCat');

  function openLightbox(globalIdx) {
    currentIdx = globalIdx;
    const item = ITEMS[globalIdx];
    lbImg.src = item.src;
    lbImg.alt = item.title;
    lbTitle.textContent = item.title;
    lbCat.textContent = CATS[item.cat].icon + ' ' + CATS[item.cat].label;
    lb.classList.add('open');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    lb.classList.remove('open');
    document.body.style.overflow = '';
    lbImg.src = '';
  }
  function prevImg() {
    const filtered = visibleItems;
    const curFilterIdx = filtered.findIndex(i => ITEMS.indexOf(i) === currentIdx);
    const prev = filtered[(curFilterIdx - 1 + filtered.length) % filtered.length];
    openLightbox(ITEMS.indexOf(prev));
  }
  function nextImg() {
    const filtered = visibleItems;
    const curFilterIdx = filtered.findIndex(i => ITEMS.indexOf(i) === currentIdx);
    const next = filtered[(curFilterIdx + 1) % filtered.length];
    openLightbox(ITEMS.indexOf(next));
  }

  lb.addEventListener('click', e => { if (e.target === lb) closeLightbox(); });
  document.getElementById('lbClose').addEventListener('click', closeLightbox);
  document.getElementById('lbPrev').addEventListener('click', prevImg);
  document.getElementById('lbNext').addEventListener('click', nextImg);

  /* Keyboard navigation */
  document.addEventListener('keydown', e => {
    if (!lb.classList.contains('open')) return;
    if (e.key === 'Escape')      closeLightbox();
    if (e.key === 'ArrowLeft')   prevImg();
    if (e.key === 'ArrowRight')  nextImg();
  });

  /* Touch swipe */
  let touchStartX = 0;
  lb.addEventListener('touchstart', e => { touchStartX = e.touches[0].clientX; }, { passive: true });
  lb.addEventListener('touchend', e => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) diff > 0 ? nextImg() : prevImg();
  });

})();
