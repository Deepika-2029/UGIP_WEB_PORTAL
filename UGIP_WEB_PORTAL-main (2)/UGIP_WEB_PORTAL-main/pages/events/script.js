/* navbar */
(function(){
  'use strict';

  const header   = document.getElementById('siteHeader');
  const menuBtn  = document.getElementById('menuBtn');
  const navList  = document.getElementById('navList');
  const backdrop = document.getElementById('backdrop');
  const btt      = document.getElementById('btt');
  const drawerTop = document.getElementById('drawerTop');
  const mApply   = document.getElementById('mApplyItem');
  const isMob    = () => window.innerWidth < 992;

  /* ─ Show/hide mobile-only elements ─ */
  function syncMobile(){
    const m = isMob();
    drawerTop.style.display = m ? 'block' : 'none';
    mApply.style.display    = m ? 'block' : 'none';
  }
  syncMobile();
  window.addEventListener('resize', syncMobile, {passive:true});

  /* ─ Drawer open/close ─ */
  function open(){
    navList.classList.add('open');
    backdrop.classList.add('show');
    menuBtn.classList.add('open');
    menuBtn.setAttribute('aria-expanded','true');
    document.body.style.overflow = 'hidden';
  }
  function close(){
    navList.classList.remove('open');
    backdrop.classList.remove('show');
    menuBtn.classList.remove('open');
    menuBtn.setAttribute('aria-expanded','false');
    document.body.style.overflow = '';
    navList.querySelectorAll('.dropdown.open').forEach(d=>d.classList.remove('open'));
    navList.querySelectorAll('.nav-link.drop-open').forEach(l=>l.classList.remove('drop-open'));
  }

  menuBtn.addEventListener('click', ()=> navList.classList.contains('open') ? close() : open());
  backdrop.addEventListener('click', close);

  /* ─ Mobile accordion ─ */
  navList.querySelectorAll('.nav-link.has-drop').forEach(toggle=>{
    toggle.addEventListener('click', function(e){
      if(!isMob()) return;
      e.preventDefault(); e.stopPropagation();
      const drop   = this.closest('.drop-wrap').querySelector('.dropdown');
      const isOpen = drop.classList.contains('open');
      navList.querySelectorAll('.dropdown.open').forEach(d=>d.classList.remove('open'));
      navList.querySelectorAll('.nav-link.drop-open').forEach(l=>l.classList.remove('drop-open'));
      if(!isOpen){ drop.classList.add('open'); this.classList.add('drop-open'); }
    });
  });

  /* ─ Close drawer on leaf link tap ─ */
  navList.querySelectorAll('a:not(.has-drop)').forEach(a=>{
    a.addEventListener('click',()=>{ if(isMob()) setTimeout(close, 110); });
  });

  /* ─ Scroll: hide on down, show on up ─ */
  let lastY = 0;
  window.addEventListener('scroll',()=>{
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 10);
    if(!isMob()) header.classList.toggle('hide', y > 80 && y > lastY);
    btt.classList.toggle('show', y > 320);
    lastY = y;
  },{passive:true});

  /* ─ Back to top ─ */
  btt.addEventListener('click',()=> window.scrollTo({top:0,behavior:'smooth'}));
})();

/* tpl-28 */
<script>
// Event data for modal
const eventsData = [];

document.addEventListener('DOMContentLoaded', function() {
    console.log('Events Data Loaded:', eventsData);
    console.log('Total Events:', eventsData.length);
    
    // ===== FILTER FUNCTIONALITY =====
    const statusFilter = document.getElementById('statusFilter');
    const tagFilter = document.getElementById('tagFilter');
    const searchFilter = document.getElementById('searchFilter');
    const sortFilter = document.getElementById('sortFilter');
    const resetBtn = document.getElementById('resetFilters');
    const eventItems = document.querySelectorAll('.event-item');
    const noResults = document.getElementById('noResults');
    const showingCount = document.getElementById('showingCount');
    const loadingState = document.getElementById('loadingState');
    
    // Hide loading state
    if (loadingState) {
        loadingState.style.display = 'none';
    }
    
    function filterEvents() {
        const status = statusFilter ? statusFilter.value : 'all';
        const tag = tagFilter ? tagFilter.value : 'all';
        const search = searchFilter ? searchFilter.value.toLowerCase() : '';
        
        let visibleCount = 0;
        
        eventItems.forEach(item => {
            const itemStatus = item.dataset.status;
            const itemTag = item.dataset.tag;
            const itemTitle = item.querySelector('.card-title')?.textContent.toLowerCase() || '';
            const itemDesc = item.querySelector('.card-text')?.textContent.toLowerCase() || '';
            
            const statusMatch = status === 'all' || itemStatus === status;
            const tagMatch = tag === 'all' || itemTag === tag;
            const searchMatch = search === '' || itemTitle.includes(search) || itemDesc.includes(search);
            
            if (statusMatch && tagMatch && searchMatch) {
                item.style.display = 'block';
                visibleCount++;
            } else {
                item.style.display = 'none';
            }
        });
        
        if(showingCount) showingCount.textContent = visibleCount;
        if(noResults) noResults.style.display = visibleCount === 0 ? 'block' : 'none';
    }
    
    // Sort function
    function sortEvents() {
        const sortBy = sortFilter ? sortFilter.value : 'date-desc';
        const container = document.getElementById('eventsContainer');
        const items = Array.from(eventItems);
        
        items.sort((a, b) => {
            const aDate = a.querySelector('.event-card')?.getAttribute('data-date') || a.querySelector('.bi-calendar')?.nextSibling?.textContent || '';
            const bDate = b.querySelector('.event-card')?.getAttribute('data-date') || b.querySelector('.bi-calendar')?.nextSibling?.textContent || '';
            const aTitle = a.querySelector('.card-title')?.textContent || '';
            const bTitle = b.querySelector('.card-title')?.textContent || '';
            const aFeatured = a.querySelector('.featured') ? 1 : 0;
            const bFeatured = b.querySelector('.featured') ? 1 : 0;
            
            if (sortBy === 'date-desc') {
                return new Date(bDate) - new Date(aDate);
            } else if (sortBy === 'date-asc') {
                return new Date(aDate) - new Date(bDate);
            } else if (sortBy === 'title-asc') {
                return aTitle.localeCompare(bTitle);
            } else if (sortBy === 'featured') {
                return bFeatured - aFeatured;
            }
            return 0;
        });
        
        // Reorder in DOM
        items.forEach(item => container.appendChild(item));
    }
    
    // Add event listeners
    if(statusFilter) statusFilter.addEventListener('change', filterEvents);
    if(tagFilter) tagFilter.addEventListener('change', filterEvents);
    if(searchFilter) searchFilter.addEventListener('input', filterEvents);
    if(sortFilter) sortFilter.addEventListener('change', function() {
        sortEvents();
        filterEvents();
    });
    
    // Reset filters
    if(resetBtn) {
        resetBtn.addEventListener('click', function() {
            if(statusFilter) statusFilter.value = 'all';
            if(tagFilter) tagFilter.value = 'all';
            if(sortFilter) sortFilter.value = 'date-desc';
            if(searchFilter) searchFilter.value = '';
            sortEvents();
            filterEvents();
        });
    }
    
    // Global reset function for no results button
    window.resetAllFilters = function() {
        if(statusFilter) statusFilter.value = 'all';
        if(tagFilter) tagFilter.value = 'all';
        if(sortFilter) sortFilter.value = 'date-desc';
        if(searchFilter) searchFilter.value = '';
        sortEvents();
        filterEvents();
    };
    
    // ===== MODAL FUNCTIONALITY =====
    const viewButtons = document.querySelectorAll('.view-event');
    
    viewButtons.forEach(button => {
        button.addEventListener('click', function(e) {
            e.stopPropagation();
            const id = this.dataset.id;
            const event = eventsData.find(e => e.id == id);
            
            if (event) {
                // Set modal content
                document.getElementById('modalTitle').textContent = event.title || 'Event Details';
                document.getElementById('modalMainImage').src = event.main_image || event.image || 'assets/images/event-placeholder.jpg';
                document.getElementById('modalDescription').textContent = event.description || 'No description available.';
                document.getElementById('modalTime').textContent = event.time || 'TBA';
                document.getElementById('modalVenue').textContent = event.venue || 'TBA';
                document.getElementById('modalOrganizer').textContent = event.organizer || 'TBA';
                document.getElementById('modalFee').textContent = event.entry_fee || 'Free';
                
                // Format date
                if (event.event_date) {
                    const date = new Date(event.event_date);
                    document.getElementById('modalDate').textContent = date.toLocaleDateString('en-US', { 
                        day: 'numeric', month: 'short', year: 'numeric' 
                    });
                } else if (event.date) {
                    const date = new Date(event.date);
                    document.getElementById('modalDate').textContent = date.toLocaleDateString('en-US', { 
                        day: 'numeric', month: 'short', year: 'numeric' 
                    });
                } else {
                    document.getElementById('modalDate').textContent = 'TBA';
                }
                
                // Status badge
                const status = event.status || 'upcoming';
                const statusBadge = document.getElementById('modalStatus');
                statusBadge.textContent = status;
                statusBadge.className = `badge bg-${status === 'upcoming' ? 'primary' : status === 'ongoing' ? 'success' : 'secondary'} me-2`;
                
                // Tag
                document.getElementById('modalTag').textContent = event.tag || event.category || 'Academic';
                
                // Documents
                const documentsSection = document.getElementById('documentsSection');
                const modalDocuments = document.getElementById('modalDocuments');
                
                if (event.documents && event.documents.length > 0) {
                    documentsSection.style.display = 'block';
                    modalDocuments.innerHTML = event.documents.map(doc => `
                        <div class="document-item d-flex justify-content-between align-items-center p-2 border-bottom">
                            <div>
                                <i class="bi bi-file-earmark-text me-2"></i>
                                <span>${doc.name}</span>
                                <small class="text-muted ms-2">(${doc.size})</small>
                            </div>
                            <button class="btn btn-sm btn-outline-primary" onclick="alert('Download: ${doc.name}')">
                                <i class="bi bi-download"></i>
                            </button>
                        </div>
                    `).join('');
                } else {
                    documentsSection.style.display = 'none';
                }
                
                // Action button
                const actionBtn = document.getElementById('modalActionBtn');
                if (event.status === 'upcoming' && event.registration_link) {
                    actionBtn.textContent = 'Register Now';
                    actionBtn.onclick = () => window.open(event.registration_link, '_blank');
                } else if (event.status === 'ongoing') {
                    actionBtn.textContent = 'Join Now';
                    actionBtn.onclick = () => alert(`Event ongoing at: ${event.venue}`);
                } else {
                    actionBtn.textContent = 'Close';
                    actionBtn.onclick = () => bootstrap.Modal.getInstance(document.getElementById('eventModal')).hide();
                }
                
                // Show modal
                const modal = new bootstrap.Modal(document.getElementById('eventModal'));
                modal.show();
            }
        });
    });
    
    // Make entire card clickable (optional)
    document.querySelectorAll('.event-card').forEach(card => {
        card.addEventListener('click', function(e) {
            if (!e.target.closest('.btn-outline-primary') && !e.target.closest('.document-icon')) {
                const viewBtn = this.querySelector('.view-event');
                if (viewBtn) viewBtn.click();
            }
        });
    });
    
    // Initial filter and sort
    filterEvents();
    sortEvents();
});
</script>

/* [CMS] navbar */
(function() {
  'use strict';
  var _uid = 'cms-c-afhgm4';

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
    // Fallback to _uid-scoped document searches for elements hoisted out of $scope (e.g. modals)
    var $q  = function(sel) { return $scope.querySelector(sel) || document.querySelector('.' + _uid + ' ' + sel); };
    var $qa = function(sel) {
      var res = $scope.querySelectorAll(sel);
      if (res.length) return res;
      try { return document.querySelectorAll(sel.split(/,(?![^(]*\))/).map(function(s){ return '.' + _uid + ' ' + s.trim(); }).join(', ')); } catch(e) { return res; }
    };
    var $id = function(id)  { return $scope.querySelector('[id="' + id + '"]') || document.querySelector('.' + _uid + ' [id="' + id + '"]'); };
    /* ── component / section code ── */
    /* ═══════════════════════════════════════════════════════
   UGIP WEBSITE — nav.js
   Navigation interactions: mobile drawer, dropdown,
   scroll-hide header, active link detection
   ═══════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const header   = $id('siteHeader');
  const menuBtn  = $id('menuBtn');
  const navList  = $id('navList');
  const backdrop = $id('backdrop');
  if (!header || !menuBtn || !navList || !backdrop) return;

  const mob = () => window.innerWidth < 992;

  /* ── Open / Close mobile drawer ── */
  function openDrawer() {
    navList.classList.add('open');
    backdrop.classList.add('show');
    menuBtn.classList.add('open');
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    navList.classList.remove('open');
    backdrop.classList.remove('show');
    menuBtn.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    navList.querySelectorAll('.dropdown.open').forEach(d => d.classList.remove('open'));
    navList.querySelectorAll('.has-drop.drop-open').forEach(l => l.classList.remove('drop-open'));
  }

  menuBtn.addEventListener('click', () =>
    navList.classList.contains('open') ? closeDrawer() : openDrawer()
  );
  backdrop.addEventListener('click', closeDrawer);

  /* ── Mobile accordion dropdowns ── */
  navList.querySelectorAll('.has-drop').forEach(trigger => {
    trigger.addEventListener('click', function (e) {
      if (!mob()) return;
      e.preventDefault();
      e.stopPropagation();
      const drop   = this.closest('.drop-wrap').querySelector('.dropdown');
      const isOpen = drop.classList.contains('open');
      navList.querySelectorAll('.dropdown.open').forEach(d => d.classList.remove('open'));
      navList.querySelectorAll('.has-drop.drop-open').forEach(l => l.classList.remove('drop-open'));
      if (!isOpen) {
        drop.classList.add('open');
        this.classList.add('drop-open');
      }
    });
  });

  /* Close drawer when a nav link is clicked (mobile) */
  navList.querySelectorAll('a:not(.has-drop)').forEach(a => {
    a.addEventListener('click', () => { if (mob()) setTimeout(closeDrawer, 120); });
  });

  /* ── Scroll: scrolled class + hide/show on desktop ── */
  let lastY = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 10);
    if (!mob()) header.classList.toggle('hide', y > 100 && y > lastY);
    lastY = y;
  }, { passive: true });

  /* ── Active nav link detection based on pathname ── */
  const path = window.location.pathname.split('/').pop() || 'index.html';
  navList.querySelectorAll('a[href]').forEach(a => {
    const href = a.getAttribute('href').split('/').pop();
    if (href && href !== '#' && href === path) {
      a.classList.add('active');
    }
  });

  /* ── Keyboard: close on Escape ── */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeDrawer();
  });

})();
  const menuBtn = $id("menuBtn");
  const navList = $id("navList");

  menuBtn.addEventListener("click", () => {
    navList.classList.toggle("active");
  });
  }

  /* Safe deferred init: runs after DOM ready */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', _cmsRun);
  } else {
    /* DOM already ready — slight async tick so canvas.js renders first */
    setTimeout(_cmsRun, 0);
  }
})();

/* [CMS] navbar */
(function() {
  'use strict';
  var _uid = 'cms-c-k08en9';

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
    // Fallback to _uid-scoped document searches for elements hoisted out of $scope (e.g. modals)
    var $q  = function(sel) { return $scope.querySelector(sel) || document.querySelector('.' + _uid + ' ' + sel); };
    var $qa = function(sel) {
      var res = $scope.querySelectorAll(sel);
      if (res.length) return res;
      try { return document.querySelectorAll(sel.split(/,(?![^(]*\))/).map(function(s){ return '.' + _uid + ' ' + s.trim(); }).join(', ')); } catch(e) { return res; }
    };
    var $id = function(id)  { return $scope.querySelector('[id="' + id + '"]') || document.querySelector('.' + _uid + ' [id="' + id + '"]'); };
    /* ── component / section code ── */
    /* ═══════════════════════════════════════════════════════
   UGIP WEBSITE — nav.js
   Navigation interactions: mobile drawer, dropdown,
   scroll-hide header, active link detection
   ═══════════════════════════════════════════════════════ */
(function () {
  'use strict';

  const header   = $id('siteHeader');
  const menuBtn  = $id('menuBtn');
  const navList  = $id('navList');
  const backdrop = $id('backdrop');
  if (!header || !menuBtn || !navList || !backdrop) return;

  const mob = () => window.innerWidth < 992;

  /* ── Open / Close mobile drawer ── */
  function openDrawer() {
    navList.classList.add('open');
    backdrop.classList.add('show');
    menuBtn.classList.add('open');
    menuBtn.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }
  function closeDrawer() {
    navList.classList.remove('open');
    backdrop.classList.remove('show');
    menuBtn.classList.remove('open');
    menuBtn.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    navList.querySelectorAll('.dropdown.open').forEach(d => d.classList.remove('open'));
    navList.querySelectorAll('.has-drop.drop-open').forEach(l => l.classList.remove('drop-open'));
  }

  menuBtn.addEventListener('click', () =>
    navList.classList.contains('open') ? closeDrawer() : openDrawer()
  );
  backdrop.addEventListener('click', closeDrawer);

  /* ── Mobile accordion dropdowns ── */
  navList.querySelectorAll('.has-drop').forEach(trigger => {
    trigger.addEventListener('click', function (e) {
      if (!mob()) return;
      e.preventDefault();
      e.stopPropagation();
      const drop   = this.closest('.drop-wrap').querySelector('.dropdown');
      const isOpen = drop.classList.contains('open');
      navList.querySelectorAll('.dropdown.open').forEach(d => d.classList.remove('open'));
      navList.querySelectorAll('.has-drop.drop-open').forEach(l => l.classList.remove('drop-open'));
      if (!isOpen) {
        drop.classList.add('open');
        this.classList.add('drop-open');
      }
    });
  });

  /* Close drawer when a nav link is clicked (mobile) */
  navList.querySelectorAll('a:not(.has-drop)').forEach(a => {
    a.addEventListener('click', () => { if (mob()) setTimeout(closeDrawer, 120); });
  });

  /* ── Scroll: scrolled class + hide/show on desktop ── */
  let lastY = 0;
  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    header.classList.toggle('scrolled', y > 10);
    if (!mob()) header.classList.toggle('hide', y > 100 && y > lastY);
    lastY = y;
  }, { passive: true });

  /* ── Active nav link detection based on pathname ── */
  const path = window.location.pathname.split('/').pop() || 'index.html';
  navList.querySelectorAll('a[href]').forEach(a => {
    const href = a.getAttribute('href').split('/').pop();
    if (href && href !== '#' && href === path) {
      a.classList.add('active');
    }
  });

  /* ── Keyboard: close on Escape ── */
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeDrawer();
  });

})();
  const menuBtn = $id("menuBtn");
  const navList = $id("navList");

  menuBtn.addEventListener("click", () => {
    navList.classList.toggle("active");
  });
  }

  /* Safe deferred init: runs after DOM ready */
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', _cmsRun);
  } else {
    /* DOM already ready — slight async tick so canvas.js renders first */
    setTimeout(_cmsRun, 0);
  }
})();