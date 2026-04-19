// Premium UI Script for: notices
document.addEventListener('DOMContentLoaded', function () {
    console.log('[CMS premium] UI loaded for table: notices');
    
    // Add micro-animations to rows
    const rows = document.querySelectorAll('.cms-modern-table tbody tr');
    rows.forEach((row, i) => {
        row.style.opacity = '0';
        row.style.animation = `cmsFadeIn 0.4s ease-out ${i * 0.05}s forwards`;
    });

    // Handle delete interactions with style
    document.querySelectorAll('.cms-btn-icon.danger').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            if (!confirm('Are you sure you want to permanently delete this record?')) {
                e.preventDefault();
            } else {
                // Subtle exit animation before reload
                const row = this.closest('tr');
                if (row) {
                    row.style.transition = 'all 0.3s';
                    row.style.opacity = '0';
                    row.style.transform = 'translateX(-10px)';
                }
            }
        });
    });
});

function openCreateForm() {
    const list = document.getElementById('cms-notices-list');
    const form = document.getElementById('cms-notices-form');
    if (list && form) {
        list.style.display = 'none';
        form.style.display = 'block';
        const titleEl = document.getElementById('form-title');
        if(titleEl) titleEl.innerText = 'Create New Record';
        form.querySelector('form').reset();
    }
}

function closeForm() {
    const list = document.getElementById('cms-notices-list');
    const form = document.getElementById('cms-notices-form');
    if (list && form) {
        form.style.display = 'none';
        list.style.display = 'block';
    }
}

function handleFormSubmit(e) {
    // Note: Bind your backend API here
    // e.preventDefault();
    const btn = e.target.querySelector('button[type="submit"]');
    if (btn) {
        const originalText = btn.innerHTML;
        btn.innerHTML = '<span style="opacity:0.7">Saving...</span>';
        btn.disabled = true;
    }
}