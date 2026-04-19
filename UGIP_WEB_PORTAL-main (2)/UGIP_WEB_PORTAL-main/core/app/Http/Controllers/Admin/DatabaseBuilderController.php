<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\TablesRegistry;
use App\Services\CrudUiGeneratorService;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

class DatabaseBuilderController extends Controller
{
    public function __construct(
        private CrudUiGeneratorService $uiGenerator
    ) {}

    public function index()
    {
        $tables = TablesRegistry::latest()->get();
        return view('admin.database.builder', compact('tables'));
    }

    public function run(Request $request)
    {
        abort_unless(auth()->user()->isSuperAdmin(), 403, 'Only Super Admins can create tables.');
        $request->validate([
            'table_name' => ['required', 'string', 'regex:/^[a-zA-Z_][a-zA-Z0-9_]{0,63}$/'],
            'ui_type'    => ['nullable', 'string', 'in:list,grid'],
            'columns' => ['required', 'array', 'min:1'],
            'columns.*.name' => ['required', 'string', 'regex:/^[a-zA-Z_][a-zA-Z0-9_]{0,63}$/'],
            'columns.*.type' => ['required', 'string', 'in:string,text,integer,bigInteger,decimal,date,dateTime,boolean'],
            'columns.*.nullable' => ['nullable', 'boolean']
        ]);

        $tableName = strtolower($request->input('table_name'));

        // Reserved tables check
        $reserved = ['tables_registry','users','media','media_files','sessions','cache',
                     'cache_locks','jobs','failed_jobs','audit_logs','blocked_ips',
                     'admin_menu_items','admin_ui_customizations','plugin_blueprints',
                     'templates','pages','migrations','password_resets', 'api_keys', 'table_permissions'];
        if (in_array($tableName, $reserved, true) || \Illuminate\Support\Facades\Schema::hasTable($tableName)) {
            return back()->with('error', "Table '{$tableName}' is reserved or already exists.");
        }

        try {
            Schema::create($tableName, function (\Illuminate\Database\Schema\Blueprint $table) use ($request) {
                $table->id();
                foreach ($request->input('columns') as $col) {
                    $type = $col['type'];
                    $name = strtolower($col['name']);
                    
                    // Prevent duplicate IDs or timestamps
                    if (in_array($name, ['id', 'created_at', 'updated_at'])) continue;

                    if ($type === 'decimal') {
                        $colDef = $table->decimal($name, 10, 2);
                    } else {
                        $colDef = $table->$type($name);
                    }

                    if (!empty($col['nullable'])) {
                        $colDef->nullable();
                    }
                }
                $table->timestamps();
            });

            // Register the table
            TablesRegistry::updateOrCreate(
                ['table_name' => $tableName],
                ['ui_type' => $request->input('ui_type', 'list')]
            );

            // Auto-provision table permissions for admin users
            \App\Models\TablePermission::provisionForTable($tableName);

            // Generate CRUD UI templates
            $this->uiGenerator->generate($tableName);

            // Automatically generate a securely hashed read-only API Key for frontend requests
            $keyData = \App\Models\ApiKey::generate("Auto-Generated Read Access: {$tableName}", $tableName, auth()->id());

            // Flash the key directly to the user (it's only shown once)
            return back()->with('success', "Table '{$tableName}' created successfully! \nYour API Key (SAVE THIS NOW!): " . $keyData['key']);
        } catch (\Exception $e) {
            // If schema creation failed but was partially created, attempting to drop it might be safe, but usually it rolls back.
            Schema::dropIfExists($tableName);
            return back()->with('error', 'Schema Error: ' . $e->getMessage());
        }
    }

    public function runRaw(Request $request)
    {
        abort_unless(auth()->user()->isSuperAdmin(), 403, 'Only Super Admins can execute raw SQL.');
        $request->validate([
            'raw_sql' => ['required', 'string'],
            'ui_type' => ['nullable', 'string', 'in:list,grid'],
        ]);

        $sql = $request->input('raw_sql');
        
        // Extract table name from CREATE TABLE IF NOT EXISTS `table_name`
        if (preg_match('/CREATE\s+TABLE\s+(?:IF\s+NOT\s+EXISTS\s+)?(?:[`"\']?)([a-zA-Z_][a-zA-Z0-9_]{0,63})(?:[`"\']?)/i', $sql, $matches)) {
            $tableName = strtolower($matches[1]);
        } else {
            return back()->with('error', 'Could not detect table name from CREATE TABLE statement. Please ensure your query begins with CREATE TABLE.');
        }

        $reserved = ['tables_registry','users','media','media_files','sessions','cache',
                     'cache_locks','jobs','failed_jobs','audit_logs','blocked_ips',
                     'admin_menu_items','admin_ui_customizations','plugin_blueprints',
                     'templates','pages','migrations','password_resets', 'api_keys', 'table_permissions'];
                     
        if (in_array($tableName, $reserved, true) || \Illuminate\Support\Facades\Schema::hasTable($tableName)) {
            return back()->with('error', "Table '{$tableName}' is reserved or already exists.");
        }

        try {
            DB::unprepared($sql);

            // Register the table
            TablesRegistry::updateOrCreate(
                ['table_name' => $tableName],
                ['ui_type' => $request->input('ui_type', 'list')]
            );

            // Auto-provision table permissions for admin users
            \App\Models\TablePermission::provisionForTable($tableName);

            // Generate CRUD UI templates
            $this->uiGenerator->generate($tableName);

            // Automatically generate a securely hashed read-only API Key for frontend requests
            $keyData = \App\Models\ApiKey::generate("Auto-Generated Read Access: {$tableName}", $tableName, auth()->id());

            // Flash the key directly to the user (it's only shown once)
            return back()->with('success', "Table '{$tableName}' created successfully! \nYour API Key (SAVE THIS NOW!): " . $keyData['key']);
        } catch (\Exception $e) {
            return back()->with('error', 'Raw SQL Execution Error: ' . $e->getMessage());
        }
    }

    public function drop(string $table)
    {
        abort_unless(auth()->user()->isSuperAdmin(), 403, 'Only Super Admins can drop tables.');
        // Validate table is registered
        $registry = TablesRegistry::where('table_name', $table)->firstOrFail();

        try {
            Schema::dropIfExists($table);
            $registry->delete();

            // Delete associated API Keys
            \App\Models\ApiKey::where('table_name', $table)->delete();

            // Clean up CRUD UI templates
            $uiDir = resource_path("crud-ui/{$table}");
            if (is_dir($uiDir)) {
                array_map('unlink', glob("{$uiDir}/*"));
                rmdir($uiDir);
            }

            // Clean up JSON data
            $dataDir = public_path("data/{$table}");
            if (is_dir($dataDir)) {
                array_map('unlink', glob("{$dataDir}/*"));
                rmdir($dataDir);
            }

            return back()->with('success', "Table '{$table}' dropped and unregistered.");
        } catch (\Exception $e) {
            return back()->with('error', 'Error: ' . $e->getMessage());
        }
    }
}
