<?php

namespace App\Services;

use Illuminate\Support\Facades\Schema;

class CrudUiGeneratorService
{
    /**
     * Generate enhanced premium CRUD templates for a newly created table.
     */
    public function generate(string $table): void
    {
        $dir = resource_path("crud-ui/{$table}");
        if (! is_dir($dir)) mkdir($dir, 0755, true);

        $columns = Schema::getColumnListing($table);

        file_put_contents("{$dir}/list.html",   $this->buildList($table, $columns));
        file_put_contents("{$dir}/form.html",   $this->buildForm($table, $columns));
        file_put_contents("{$dir}/style.css",   $this->buildCss($table));
        file_put_contents("{$dir}/script.js",   $this->buildJs($table));
    }

    private function buildList(string $table, array $columns): string
    {
        $headers = implode("\n                        ", array_map(function ($col) {
            $label = ucwords(str_replace('_', ' ', $col));
            return "<th>{$label}</th>";
        }, $columns));

        $title = ucwords(str_replace('_', ' ', $table));

        return <<<HTML
<!-- Auto-generated Premium List Template for: {$table} -->
<div class="cms-ui-wrapper cms-fade-in" id="cms-{$table}-list">
    <div class="cms-ui-header">
        <div class="cms-ui-title-group">
            <h2>{$title}</h2>
            <p>Manage and organize all records in your {$title} database efficiently.</p>
        </div>
        <button class="cms-btn cms-btn-primary" onclick="openCreateForm()">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>
            Add New Record
        </button>
    </div>

    <div class="cms-glass-card">
        <div class="table-responsive">
            <table class="cms-modern-table">
                <thead>
                    <tr>
                        {$headers}
                        <th class="actions-cell">Actions</th>
                    </tr>
                </thead>
                <tbody>
                    <!-- Backend will populate rows here -->
                </tbody>
            </table>
        </div>
    </div>
</div>
HTML;
    }

    private function buildForm(string $table, array $columns): string
    {
        $editable = array_filter($columns, fn($c) => !in_array($c, ['id', 'created_at', 'updated_at', 'has_documents']));

        $fieldsHtml = '';
        foreach ($editable as $col) {
            $label = ucwords(str_replace('_', ' ', $col));
            $type = 'text';
            if (str_contains(strtolower($col), 'date')) $type = 'date';
            if (str_contains(strtolower($col), 'email')) $type = 'email';
            if (str_contains(strtolower($col), 'password')) $type = 'password';

            $fieldsHtml .= <<<HTML
                <div class="cms-form-group">
                    <label for="f_{$col}">{$label}</label>
                    <div class="cms-input-wrapper">
                        <input type="{$type}" name="{$col}" id="f_{$col}" class="cms-form-control" placeholder="Enter {$label}..." />
                    </div>
                </div>

HTML;
        }

        $title = rtrim(ucwords(str_replace('_', ' ', $table)), 's');

        return <<<HTML
<!-- Auto-generated Premium Form Template for: {$table} -->
<div class="cms-ui-wrapper cms-fade-in" id="cms-{$table}-form" style="display: none;">
    <div class="cms-ui-header">
        <div class="cms-ui-title-group">
            <h2 id="form-title">Create New {$title}</h2>
            <p>Fill out the details below to add or update a record.</p>
        </div>
        <button class="cms-btn cms-btn-ghost" onclick="closeForm()">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="19" y1="12" x2="5" y2="12"></line><polyline points="12 19 5 12 12 5"></polyline></svg>
            Back to List
        </button>
    </div>

    <div class="cms-glass-card">
        <form class="cms-modern-form" onsubmit="handleFormSubmit(event)">
            <div class="cms-form-grid">
{$fieldsHtml}
            </div>
            
            <div class="cms-form-actions">
                <button type="button" class="cms-btn cms-btn-light" onclick="closeForm()">Cancel</button>
                <button type="submit" class="cms-btn cms-btn-primary">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z"></path><polyline points="17 21 17 13 7 13 7 21"></polyline><polyline points="7 3 7 8 15 8"></polyline></svg>
                    Save Record
                </button>
            </div>
        </form>
    </div>
</div>
HTML;
    }

    private function buildCss(string $table): string
    {
        return <<<CSS
/* Premium Glassmorphic CRUD UI Styles for: {$table} */
:root {
    --cms-card-bg: rgba(255, 255, 255, 0.85);
    --cms-card-border: rgba(255, 255, 255, 0.6);
    --cms-shadow: 0 10px 40px rgba(15, 23, 42, 0.06);
    
    --cms-primary: #6366f1;
    --cms-primary-hover: #4f46e5;
    --cms-text-main: #0f172a;
    --cms-text-muted: #64748b;
    --cms-border: #e2e8f0;
    --cms-input-bg: rgba(255, 255, 255, 0.9);
}

.cms-ui-wrapper {
    font-family: 'Inter', system-ui, -apple-system, sans-serif;
    color: var(--cms-text-main);
    padding: 2rem 1rem;
    max-width: 1200px;
    margin: 0 auto;
    animation: cmsFadeIn 0.5s cubic-bezier(0.16, 1, 0.3, 1);
}

.cms-ui-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-end;
    margin-bottom: 2rem;
    flex-wrap: wrap;
    gap: 1rem;
}

.cms-ui-title-group h2 {
    font-size: 2rem;
    font-weight: 800;
    margin: 0 0 0.5rem 0;
    background: linear-gradient(135deg, #4f46e5, #ec4899);
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    letter-spacing: -0.02em;
}

.cms-ui-title-group p {
    font-size: 1rem;
    color: var(--cms-text-muted);
    margin: 0;
}

.cms-glass-card {
    background: var(--cms-card-bg);
    backdrop-filter: blur(16px);
    -webkit-backdrop-filter: blur(16px);
    border: 1px solid var(--cms-card-border);
    box-shadow: var(--cms-shadow);
    border-radius: 16px;
    overflow: hidden;
    transition: transform 0.3s ease;
}

.table-responsive {
    overflow-x: auto;
    width: 100%;
}

.cms-modern-table {
    width: 100%;
    border-collapse: separate;
    border-spacing: 0;
    background: transparent;
}

.cms-modern-table th {
    background: rgba(248, 250, 252, 0.7);
    padding: 1.25rem 1.5rem;
    font-size: 0.8rem;
    font-weight: 700;
    text-transform: uppercase;
    letter-spacing: 0.08em;
    color: var(--cms-text-muted);
    border-bottom: 2px solid var(--cms-border);
    text-align: left;
    white-space: nowrap;
}

.cms-modern-table td {
    padding: 1.25rem 1.5rem;
    border-bottom: 1px solid var(--cms-border);
    font-size: 0.95rem;
    color: var(--cms-text-main);
    transition: background 0.2s;
    white-space: nowrap;
}

.cms-modern-table tbody tr {
    transition: all 0.2s ease;
}

.cms-modern-table tbody tr:hover {
    background: rgba(255, 255, 255, 0.6);
    transform: scale(1.001);
}

.cms-modern-table tbody tr:last-child td {
    border-bottom: none;
}

.actions-cell {
    text-align: right !important;
}

.cms-action-icons {
    display: flex;
    gap: 0.5rem;
    justify-content: flex-end;
}

/* Form Styles */
.cms-modern-form {
    padding: 2.5rem;
    background: rgba(255, 255, 255, 0.4);
}

.cms-form-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 2rem;
}

.cms-form-group {
    display: flex;
    flex-direction: column;
}

.cms-form-group label {
    font-weight: 600;
    font-size: 0.9rem;
    color: var(--cms-text-main);
    margin-bottom: 0.5rem;
}

.cms-input-wrapper {
    position: relative;
}

.cms-form-control {
    width: 100%;
    padding: 0.85rem 1.25rem;
    background: var(--cms-input-bg);
    border: 1px solid var(--cms-border);
    border-radius: 10px;
    font-size: 1rem;
    color: var(--cms-text-main);
    transition: all 0.3s cubic-bezier(0.16, 1, 0.3, 1);
    box-shadow: inset 0 2px 4px rgba(0,0,0,0.02);
}

.cms-form-control:focus {
    outline: none;
    border-color: var(--cms-primary);
    box-shadow: 0 0 0 4px rgba(99, 102, 241, 0.15);
    background: white;
}

.cms-form-actions {
    display: flex;
    justify-content: flex-end;
    gap: 1rem;
    margin-top: 2.5rem;
    padding-top: 2rem;
    border-top: 1px solid rgba(0,0,0,0.08);
}

/* Buttons */
.cms-btn {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    gap: 0.6rem;
    padding: 0.75rem 1.5rem;
    border-radius: 10px;
    font-size: 0.95rem;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.25s cubic-bezier(0.16, 1, 0.3, 1);
    border: none;
    text-decoration: none;
}

.cms-btn svg {
    width: 1.2em;
    height: 1.2em;
}

.cms-btn-primary {
    background: var(--cms-primary);
    color: white;
    box-shadow: 0 4px 14px rgba(99, 102, 241, 0.3);
}

.cms-btn-primary:hover {
    background: var(--cms-primary-hover);
    transform: translateY(-2px);
    box-shadow: 0 6px 20px rgba(99, 102, 241, 0.4);
}

.cms-btn-ghost {
    background: transparent;
    color: var(--cms-text-muted);
}

.cms-btn-ghost:hover {
    background: rgba(0,0,0,0.05);
    color: var(--cms-text-main);
}

.cms-btn-light {
    background: white;
    color: var(--cms-text-main);
    border: 1px solid var(--cms-border);
    box-shadow: 0 2px 5px rgba(0,0,0,0.02);
}

.cms-btn-light:hover {
    background: #f8fafc;
    border-color: #cbd5e1;
}

.cms-btn-icon {
    padding: 0.5rem;
    border-radius: 8px;
    color: var(--cms-text-muted);
    background: transparent;
    border: none;
    cursor: pointer;
    transition: all 0.2s;
    display: inline-flex;
}

.cms-btn-icon:hover {
    background: rgba(99, 102, 241, 0.1);
    color: var(--cms-primary);
}

.cms-btn-icon.danger:hover {
    color: #ef4444;
    background: rgba(239, 68, 68, 0.1);
}

@keyframes cmsFadeIn {
    from { opacity: 0; transform: translateY(15px); }
    to { opacity: 1; transform: translateY(0); }
}
CSS;
    }

    private function buildJs(string $table): string
    {
        return <<<JS
// Premium UI Script for: {$table}
document.addEventListener('DOMContentLoaded', function () {
    console.log('[CMS premium] UI loaded for table: {$table}');
    
    // Add micro-animations to rows
    const rows = document.querySelectorAll('.cms-modern-table tbody tr');
    rows.forEach((row, i) => {
        row.style.opacity = '0';
        row.style.animation = `cmsFadeIn 0.4s ease-out \${i * 0.05}s forwards`;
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
    const list = document.getElementById('cms-{$table}-list');
    const form = document.getElementById('cms-{$table}-form');
    if (list && form) {
        list.style.display = 'none';
        form.style.display = 'block';
        const titleEl = document.getElementById('form-title');
        if(titleEl) titleEl.innerText = 'Create New Record';
        form.querySelector('form').reset();
    }
}

function closeForm() {
    const list = document.getElementById('cms-{$table}-list');
    const form = document.getElementById('cms-{$table}-form');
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
JS;
    }
}
