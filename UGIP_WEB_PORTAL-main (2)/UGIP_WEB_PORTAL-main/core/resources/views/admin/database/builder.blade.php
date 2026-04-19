@extends('admin.layout')
@section('title', 'Database & API Builder')
@section('page-title', 'Database & API Builder')

@push('styles')
<style>
.db-hero { background: color-mix(in srgb, var(--surface) 20%, var(--surface-2)); border-radius: 16px; border: 1px solid var(--border); padding: 24px; margin-bottom: 24px; position: relative; overflow: hidden; box-shadow: var(--shadow-sm); }
.db-hero::after { content: ""; position: absolute; right: -50px; top: -50px; width: 300px; height: 300px; background: radial-gradient(circle, rgba(var(--accent-rgb),0.15) 0%, transparent 70%); border-radius: 50%; }

.sql-editor { width: 100%; font-family: 'Consolas', 'Fira Code', monospace; font-size: 14px; padding: 20px; border: 1px solid var(--border); border-radius: 12px; background: var(--surface-2); color: var(--text-2); min-height: 250px; resize: vertical; line-height: 1.6; tab-size: 4; transition: 0.2s; }
.sql-editor:focus { outline: none; border-color: var(--accent); box-shadow: 0 0 0 4px rgba(var(--accent-rgb),0.15); }

.db-tabs { display: flex; gap: 12px; margin-bottom: 20px; border-bottom: 1px solid var(--border); padding-bottom: 8px; }
.db-tab { background: transparent; border: none; font-size: 14px; font-weight: 600; color: var(--text-3); cursor: pointer; padding: 8px 12px; border-radius: 8px; transition: 0.2s; }
.db-tab.active { background: rgba(var(--accent-rgb),0.1); color: var(--accent); }
.db-tab:hover:not(.active) { color: var(--text); background: var(--surface-2); }

.example-chips { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 16px; }
.example-btn { background: var(--surface-2); border: 1px solid var(--border); border-radius: 8px; padding: 6px 14px; font-size: 12px; font-weight: 600; cursor: pointer; color: var(--text-3); transition: 0.2s; }
.example-btn:hover { background: rgba(var(--accent-rgb),0.1); border-color: var(--accent); color: var(--accent); box-shadow: 0 4px 12px rgba(0,0,0,0.1); }

.db-grid { display: grid; grid-template-columns: 3fr 2fr; gap: 24px; margin-bottom: 30px; }
@media(max-width: 900px) { .db-grid { grid-template-columns: 1fr; } }
.db-panel { background: var(--surface); border-radius: 16px; border: 1px solid var(--border); padding: 24px; box-shadow: var(--shadow-xs); }
.panel-title { font-size: 16px; font-weight: 600; color: var(--text); margin-bottom: 16px; display: flex; align-items: center; gap: 8px; }

.table-list { display: flex; flex-direction: column; gap: 12px; }
.table-item { background: var(--surface-2); border-radius: 12px; border: 1px solid var(--border); padding: 16px; display: flex; justify-content: space-between; align-items: center; transition: 0.2s; }
.table-item:hover { transform: translateY(-2px); box-shadow: var(--shadow); border-color: rgba(var(--accent-rgb),0.3); }
.table-icon { width: 40px; height: 40px; border-radius: 10px; background: rgba(var(--accent-rgb),0.1); color: var(--accent); display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
.table-name { font-weight: 700; font-size: 15px; color: var(--text); margin-bottom: 4px; }
.table-meta { font-size: 12px; color: var(--text-3); font-family: monospace; }
</style>
@endpush

@section('content')

@if(session('new_key') || (session('success') && strpos(session('success'), 'Your API Key') !== false))
<div style="background: linear-gradient(135deg, #10b981, #059669); border-radius: 16px; padding: 24px; margin-bottom: 24px; box-shadow: 0 10px 30px rgba(16,185,129,0.2); color: white; display: flex; flex-direction: column; gap: 12px;">
    <h3 style="margin: 0; font-size: 20px; font-weight: 800; display:flex; align-items:center; gap:8px;">
        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
        Table Built & API Key Generated!
    </h3>
    <p style="margin: 0; font-size: 14px; opacity: 0.9;">Your Management UI is ready. We've also auto-generated a secure Read-Only API Key for this table. Save it securely.</p>
    
    @php
        // Extract raw key string safely if flashed differently
        $rawSuccess = session('success') ?? '';
        $keyString = session('new_key');
        if(!$keyString && preg_match('/Your API Key \(SAVE THIS NOW!\):\s*([a-f0-9]+)/i', $rawSuccess, $m)){
            $keyString = $m[1];
        }
    @endphp

    @if($keyString)
    <div style="display:flex; gap: 12px; align-items:center; margin-top: 8px;">
        <code id="gen-key-val" style="background: rgba(0,0,0,0.3); padding: 14px 20px; border-radius: 8px; font-family: monospace; font-size: 18px; flex: 1; border: 1px solid rgba(255,255,255,0.2); font-weight:700; user-select:all; color:#ecfdf5;">{{ $keyString }}</code>
        <button onclick="copyGeneratedKey()" id="copy-gen-btn" class="btn-cms btn-cms-primary" style="padding: 14px 28px; font-size:15px;">Copy Key</button>
    </div>
    @endif
</div>
<script>
function copyGeneratedKey() {
    navigator.clipboard.writeText(document.getElementById('gen-key-val').textContent);
    document.getElementById('copy-gen-btn').textContent = 'Copied!';
    setTimeout(() => document.getElementById('copy-gen-btn').textContent = 'Copy Key', 2000);
}
</script>
@endif

<div class="db-hero">
<div class="db-hero">
    <h2 style="margin:0 0 8px; color:var(--text); font-size:24px;">Database Schema Builder</h2>
    <p style="margin:0; color:var(--text-3); font-size:14px; max-width:700px; line-height:1.5;">
        Write SQL to create custom tables. The CMS automatically scaffolds beautiful Management UIs and REST API endpoints instantly.
    </p>
</div>

<div class="db-grid">

    {{-- SQL Input --}}
    <div class="db-panel">
        <h3 class="panel-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" class="text-accent" style="color:var(--accent)"><polyline points="4 7 4 4 20 4 20 7"/><line x1="9" y1="20" x2="15" y2="20"/><line x1="12" y1="4" x2="12" y2="20"/></svg>
            Execute SQL Query
        </h3>
        
        <div class="db-tabs">
            <button class="db-tab active" onclick="switchDbTab('gui')">GUI Builder</button>
            <button class="db-tab" onclick="switchDbTab('raw')">Raw SQL</button>
        </div>

        <div id="db-gui-panel">
            <div class="example-chips">
                <button type="button" class="example-btn" onclick="loadExample('products')">📦 E-Commerce Product</button>
                <button type="button" class="example-btn" onclick="loadExample('events')">📅 Event Management</button>
            </div>

            <form action="{{ route('admin.database.run') }}" method="POST" id="schema-form">
                @csrf
                <div style="margin-bottom: 20px; display: grid; grid-template-columns: 2fr 1fr; gap: 16px;">
                    <div>
                        <label style="display:block; font-size:14px; font-weight:600; color:var(--text); margin-bottom:8px;">Table Name</label>
                        <input type="text" name="table_name" id="table_name" placeholder="e.g. products" required pattern="^[a-zA-Z_][a-zA-Z0-9_]{0,63}$" style="width:100%; border:1px solid var(--border); border-radius:8px; padding:12px; background:var(--surface-2); color:var(--text); font-size:15px; outline:none;" onfocus="this.style.borderColor='var(--accent)';" onblur="this.style.borderColor='var(--border)';">
                    </div>
                    <div>
                        <label style="display:block; font-size:14px; font-weight:600; color:var(--text); margin-bottom:8px;">CRUD UI Type</label>
                        <select name="ui_type" style="width:100%; border:1px solid var(--border); border-radius:8px; padding:12px; background:var(--surface-2); color:var(--text); font-size:15px; outline:none;" onfocus="this.style.borderColor='var(--accent)';" onblur="this.style.borderColor='var(--border)';">
                            <option value="list">Base Table (Data-heavy)</option>
                            <option value="grid">Grid Gallery (Image/Card-heavy)</option>
                        </select>
                    </div>
                </div>

                <div style="margin-bottom: 12px; display:flex; justify-content:space-between; align-items:center;">
                    <label style="font-size:14px; font-weight:600; color:var(--text);">Columns schema</label>
                    <span style="font-size:12px; color:var(--text-3);">(id, created_at, updated_at are added auto)</span>
                </div>

                <div id="col-list" style="display:flex; flex-direction:column; gap:12px; margin-bottom:20px;">
                    <!-- Initial Column -->
                    <div class="col-row" style="display:flex; gap:12px; align-items:center;">
                        <input type="text" name="columns[0][name]" placeholder="Column name (e.g. title)" required pattern="^[a-zA-Z_][a-zA-Z0-9_]{0,63}$" style="flex:1; border:1px solid var(--border); border-radius:6px; padding:10px; background:var(--surface-2); color:var(--text);">
                        <select name="columns[0][type]" style="flex:1; border:1px solid var(--border); border-radius:6px; padding:10px; background:var(--surface-2); color:var(--text);">
                            <option value="string">String (VARCHAR)</option>
                            <option value="text">Text (Long)</option>
                            <option value="integer">Integer</option>
                            <option value="bigInteger">Big Integer</option>
                            <option value="decimal">Decimal (10,2)</option>
                            <option value="date">Date</option>
                            <option value="dateTime">DateTime</option>
                            <option value="boolean">Boolean</option>
                        </select>
                        <label style="display:flex; align-items:center; gap:6px; color:var(--text-2); font-size:13px; cursor:pointer;">
                            <input type="checkbox" name="columns[0][nullable]" value="1"> Nullable
                        </label>
                        <button type="button" onclick="this.parentElement.remove()" style="background:transparent; border:none; color:var(--red); font-size:16px; cursor:pointer; padding:4px;">&times;</button>
                    </div>
                </div>

                <button type="button" onclick="addColumnRow()" style="background:var(--surface-3); color:var(--text-2); border:1px dashed var(--border); border-radius:8px; padding:10px; width:100%; font-weight:600; cursor:pointer; margin-bottom:24px; transition:0.2s;" onmouseover="this.style.background='rgba(var(--accent-rgb),0.1)';this.style.borderColor='var(--accent)';this.style.color='var(--accent)';" onmouseout="this.style.background='var(--surface-3)';this.style.borderColor='var(--border)';this.style.color='var(--text-2)';">
                    + Add Column
                </button>

                <div style="display:flex; justify-content:flex-end;">
                    <button type="submit" class="btn-cms btn-cms-primary" style="padding:12px 24px;">Execute & Scaffold UI</button>
                </div>
            </form>
        </div>

        <div id="db-raw-panel" style="display:none;">
            <p style="font-size:13px; color:var(--text-3); margin-top:0; margin-bottom:16px;">Run RAW queries including `CREATE TABLE`, `INSERT`, etc. Multiple queries are supported.</p>
            <form action="{{ route('admin.database.run-raw') }}" method="POST">
                @csrf
                <div style="margin-bottom: 20px;">
                    <textarea name="raw_sql" class="sql-editor" placeholder="CREATE TABLE IF NOT EXISTS notices (&#10;    id INT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,&#10;    title VARCHAR(500) NOT NULL&#10;);" required></textarea>
                </div>
                <div style="margin-bottom: 20px;">
                    <label style="display:block; font-size:14px; font-weight:600; color:var(--text); margin-bottom:8px;">CRUD UI Type</label>
                    <select name="ui_type" style="width:100%; border:1px solid var(--border); border-radius:8px; padding:12px; background:var(--surface-2); color:var(--text); font-size:15px; outline:none;" onfocus="this.style.borderColor='var(--accent)';" onblur="this.style.borderColor='var(--border)';">
                        <option value="list">Base Table (Data-heavy)</option>
                        <option value="grid">Grid Gallery (Image/Card-heavy)</option>
                    </select>
                </div>
                <div style="display:flex; justify-content:flex-end;">
                    <button type="submit" class="btn-cms btn-cms-primary" style="padding:12px 24px;">Execute Raw SQL</button>
                </div>
            </form>
        </div>
    </div>

    {{-- Registered Tables --}}
    <div class="db-panel">
        <h3 class="panel-title">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#10b981" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>
            Active Managed Tables
        </h3>

        <div class="table-list">
            @forelse($tables as $t)
            <div class="table-item">
                <div style="display:flex; align-items:center; gap:16px;">
                    <div class="table-icon">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
                    </div>
                    <div>
                        <div class="table-name">{{ $t->table_name }}</div>
                        <div class="table-meta">UI Scaffolded &middot; API Ready</div>
                    </div>
                </div>
                <div style="display:flex; gap:8px;">
                    <a href="{{ route('admin.crud.index', $t->table_name) }}" style="background:var(--green-bg); color:var(--green); border:none; padding:8px 12px; border-radius:6px; font-size:12px; font-weight:600; text-decoration:none;">Manage Data</a>
                    <form id="drop-{{ $t->table_name }}" method="POST" action="{{ route('admin.database.drop', $t->table_name) }}" style="margin:0;">
                        @csrf @method('DELETE')
                        <button type="button" onclick="dropTable('{{ $t->table_name }}')" style="background:transparent; border:1px solid var(--red-border); color:var(--red); padding:8px 12px; border-radius:6px; font-size:12px; font-weight:600; cursor:pointer; transition:0.2s;">Drop</button>
                    </form>
                </div>
            </div>
            @empty
            <div style="padding:40px; text-align:center; color:var(--text-3);">
                <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="margin-bottom:12px; opacity:0.5;"><ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/></svg>
                <p style="margin:0; font-size:14px;">No managed tables yet.</p>
                <p style="margin:4px 0 0; font-size:12px;">Execute SQL to build one!</p>
            </div>
            @endforelse
        </div>
    </div>
</div>

{{-- Architecture Features Walkthrough --}}
<div style="display:grid; grid-template-columns:repeat(3,1fr); gap:16px; margin-top:20px;">
    <div style="background:var(--surface-2); border-radius:12px; padding:20px; border:1px solid var(--border);">
        <h4 style="margin:0 0 8px; color:var(--text); font-size:14px;">1. Instant UIs</h4>
        <p style="margin:0; color:var(--text-3); font-size:12px;">Every table generates a full management dashboard for your team automatically.</p>
    </div>
    <div style="background:var(--surface-2); border-radius:12px; padding:20px; border:1px solid var(--border);">
        <h4 style="margin:0 0 8px; color:var(--text); font-size:14px;">2. Access Keys</h4>
        <p style="margin:0; color:var(--text-3); font-size:12px;">Creates hashed API Keys per table to strictly control frontend component database read access.</p>
    </div>
    <div style="background:var(--surface-2); border-radius:12px; padding:20px; border:1px solid var(--border);">
        <h4 style="margin:0 0 8px; color:var(--text); font-size:14px;">3. Cache Bound</h4>
        <p style="margin:0; color:var(--text-3); font-size:12px;">Frontend APIs hit a micro-cache system bypassing heavy DB queries for speed.</p>
    </div>
</div>

@endsection

@push('scripts')
<script>
function switchDbTab(type) {
    document.querySelectorAll('.db-tab').forEach(t => t.classList.remove('active'));
    document.getElementById('db-gui-panel').style.display = 'none';
    document.getElementById('db-raw-panel').style.display = 'none';
    
    if (type === 'gui') {
        document.querySelector('.db-tab:nth-child(1)').classList.add('active');
        document.getElementById('db-gui-panel').style.display = 'block';
    } else {
        document.querySelector('.db-tab:nth-child(2)').classList.add('active');
        document.getElementById('db-raw-panel').style.display = 'block';
    }
}

let colIndex = 1;
function addColumnRow(name = '', type = 'string', nullable = false) {
    const list = document.getElementById('col-list');
    const row = document.createElement('div');
    row.className = 'col-row';
    row.style = "display:flex; gap:12px; align-items:center;";
    row.innerHTML = `
        <input type="text" name="columns[${colIndex}][name]" value="${name}" placeholder="Column name" required pattern="^[a-zA-Z_][a-zA-Z0-9_]{0,63}$" style="flex:1; border:1px solid var(--border); border-radius:6px; padding:10px; background:var(--surface-2); color:var(--text);">
        <select name="columns[${colIndex}][type]" style="flex:1; border:1px solid var(--border); border-radius:6px; padding:10px; background:var(--surface-2); color:var(--text);">
            <option value="string" ${type==='string'?'selected':''}>String (VARCHAR)</option>
            <option value="text" ${type==='text'?'selected':''}>Text (Long)</option>
            <option value="integer" ${type==='integer'?'selected':''}>Integer</option>
            <option value="bigInteger" ${type==='bigInteger'?'selected':''}>Big Integer</option>
            <option value="decimal" ${type==='decimal'?'selected':''}>Decimal (10,2)</option>
            <option value="date" ${type==='date'?'selected':''}>Date</option>
            <option value="dateTime" ${type==='dateTime'?'selected':''}>DateTime</option>
            <option value="boolean" ${type==='boolean'?'selected':''}>Boolean</option>
        </select>
        <label style="display:flex; align-items:center; gap:6px; color:var(--text-3); font-size:13px; cursor:pointer;">
            <input type="checkbox" name="columns[${colIndex}][nullable]" value="1" ${nullable?'checked':''}> Nullable
        </label>
        <button type="button" onclick="this.parentElement.remove()" style="background:transparent; border:none; color:var(--red); font-size:16px; cursor:pointer; padding:4px;">&times;</button>
    `;
    list.appendChild(row);
    colIndex++;
}

window.loadExample = function(type) {
    document.getElementById('col-list').innerHTML = ''; // clear
    if (type === 'products') {
        document.getElementById('table_name').value = 'products';
        addColumnRow('title', 'string', false);
        addColumnRow('price', 'decimal', false);
        addColumnRow('image', 'string', true);
        addColumnRow('description', 'text', true);
    } else if (type === 'events') {
        document.getElementById('table_name').value = 'events';
        addColumnRow('event_title', 'string', false);
        addColumnRow('event_date', 'date', false);
        addColumnRow('location', 'string', true);
    }
}

async function dropTable(name) {
    let ok = false;
    if (typeof cmsConfirm === 'function') {
        ok = await cmsConfirm('Drop Table "'+name+'"?', 'This permanently destroys the table, ALL its management data, AND revokes all active API Keys bound to it!', 'Yes, Drop it', 'btn-cms-danger');
    } else {
        ok = window.confirm('Drop ' + name + '? This cannot be undone.');
    }
    if(ok) {
        document.getElementById('drop-'+name).submit();
    }
}
</script>
@endpush