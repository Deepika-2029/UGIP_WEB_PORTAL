<?php

namespace App\Http\Controllers\Public;

use App\Http\Controllers\Controller;
use App\Models\ApiKey;
use App\Models\TablesRegistry;
use App\Services\ApiCacheService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

/**
 * ApiController — v3.0
 *
 * CHANGED: Checks ApiCacheService before hitting MySQL.
 * All other logic (auth, rate limit, sanitization) unchanged.
 */
class ApiController extends Controller
{
    public function __construct(private ApiCacheService $cache) {}

    public function tableData(Request $request, string $table): JsonResponse
    {
        // Rate limit: 60 requests/minute per IP
        $ip      = $request->ip();
        $limiter = app(\Illuminate\Cache\RateLimiter::class);
        $rlKey   = 'public-api|' . md5($ip);

        if ($limiter->tooManyAttempts($rlKey, 60)) {
            $retryAfter = $limiter->availableIn($rlKey);
            return response()->json([
                'error'       => 'Rate limit exceeded. Max 60 requests per minute.',
                'retry_after' => $retryAfter,
            ], 429)->header('Retry-After', $retryAfter);
        }
        $limiter->hit($rlKey, 60);

        // API key validation
        $apiKeyStr = $request->query('key') ?? $request->header('X-API-Key');
        if (!$apiKeyStr) {
            return response()->json(['error' => 'API key required.'], 401);
        }

        $apiKey = ApiKey::verify($apiKeyStr);
        if (!$apiKey || !$apiKey->isValid()) {
            usleep(200000); // Slow brute-force
            return response()->json(['error' => 'Invalid or expired API key.'], 403);
        }

        if ($apiKey->table_name !== $table) {
            return response()->json(['error' => 'This key does not have access to that table.'], 403);
        }

        if (!TablesRegistry::where('table_name', $table)->exists()) {
            return response()->json(['error' => 'Table not found.'], 404);
        }

        $page = max(1, (int) $request->query('page', 1));

        $hasCustomRules = !empty($apiKey->data_limit) || !empty($apiKey->data_sort);

        if (!$hasCustomRules) {
            // ── Try file cache first ──────────────────────────────────────────
            $cached = $this->cache->read($table, $page);
            if ($cached !== null) {
                $apiKey->recordUsage();
                return response()->json($cached)
                    ->header('X-Cache',               'HIT')
                    ->header('Cache-Control',          'no-store, private')
                    ->header('X-Content-Type-Options', 'nosniff');
            }
        }

        // ── Cache miss: query MySQL ───────────────────────────────────────
        $perPage = $apiKey->data_limit ?? 10;
        
        $queryBuilder = DB::table($table);
        $total = $queryBuilder->count();

        // Apply sort
        if ($apiKey->data_sort === 'latest') {
            $queryBuilder->orderByDesc('id'); // Assuming 'id' is standard primary key
        } elseif ($apiKey->data_sort === 'oldest') {
            $queryBuilder->orderBy('id');
        } else {
            $queryBuilder->orderBy('id');
        }

        $rows = $queryBuilder
            ->offset(($page - 1) * $perPage)
            ->limit($perPage)
            ->get()
            ->map(fn($r) => $this->sanitizeRow((array) $r))
            ->toArray();

        $payload = [
            'table'       => $table,
            'page'        => $page,
            'per_page'    => $perPage,
            'total'       => $total,
            'total_pages' => max(1, (int) ceil($total / $perPage)),
            'data'        => $rows,
        ];

        $apiKey->recordUsage();

        if (!$hasCustomRules) {
            // Rebuild full cache async-safely (write all pages) if completely standard
            try { $this->cache->rebuild($table); } catch (\Throwable) {}
        }

        return response()->json($payload)
            ->header('X-Cache',                       'MISS')
            ->header('Cache-Control',                 'no-store, private')
            ->header('X-Content-Type-Options',        'nosniff')
            ->header('Access-Control-Allow-Origin',   '*')
            ->header('Access-Control-Allow-Methods',  'GET')
            ->header('Access-Control-Allow-Headers',  'X-API-Key, Authorization');
    }

    private function sanitizeRow(array $row): array
    {
        foreach (['password','token','secret','api_key','api_secret','remember_token'] as $col) {
            unset($row[$col]);
        }
        foreach ($row as $k => $v) {
            // Unpack single-file JSON arrays stored by the CRUD uploader ["url"] → "url"
            if (is_string($v) && str_starts_with($v, '[') && str_ends_with($v, ']')) {
                $decoded = json_decode($v, true);
                if (is_array($decoded)) {
                    if (count($decoded) === 0)      $row[$k] = null;
                    elseif (count($decoded) === 1)  $row[$k] = $decoded[0];
                    else                            $row[$k] = $decoded;
                }
            }
            // Normalise the value (may have changed above)
            $val = $row[$k];

            if (is_string($val)) {
                // Convert relative media paths → /media/filename
                if (str_starts_with($val, 'media/')) {
                    $row[$k] = '/' . $val;
                    $val = $row[$k];
                }
                // Convert full Laravel dev-server media URLs → /media/filename
                // e.g. http://127.0.0.1:8000/media/file.pdf  →  /media/file.pdf
                //      http://127.0.0.1:8000/media-serve/file.pdf  →  /media/file.pdf
                if (preg_match('~^https?://[^/]+?/((?:media|media-serve)/[^?#]+)~i', $val, $m)) {
                    $row[$k] = '/' . $m[1];
                }
            } elseif (is_array($val)) {
                foreach ($val as $arrK => $arrV) {
                    if (!is_string($arrV)) continue;
                    if (str_starts_with($arrV, 'media/')) {
                        $row[$k][$arrK] = '/' . $arrV;
                    } elseif (preg_match('~^https?://[^/]+?/((?:media|media-serve)/[^?#]+)~i', $arrV, $m)) {
                        $row[$k][$arrK] = '/' . $m[1];
                    }
                }
            }
        }
        return $row;
    }

    public function serveMediaAsset(int $id)
    {
        $media = \App\Models\MediaFile::find($id);

        if (!$media) {
            abort(404, 'Media not found');
        }

        // Cloud assets — redirect directly
        if ($media->is_cloud) {
            return redirect($media->file_path);
        }

        $fp = $media->file_path;

        // Try all possible paths in order:
        // 1. storage/app/public (symlinked as public/storage)
        // 2. public_path directly
        // 3. storage_path('app/public/...')
        $candidates = [
            storage_path('app/public/' . ltrim($fp, '/')),
            public_path(ltrim($fp, '/')),
            storage_path('app/' . ltrim($fp, '/')),
        ];

        $resolvedPath = null;
        foreach ($candidates as $candidate) {
            if (file_exists($candidate)) {
                $resolvedPath = $candidate;
                break;
            }
        }

        if (!$resolvedPath) {
            abort(404, 'Asset file not found on disk');
        }

        $ext  = strtolower(pathinfo($resolvedPath, PATHINFO_EXTENSION));
        $mime = $media->mime_type
            ?: ((new \finfo(FILEINFO_MIME_TYPE))->file($resolvedPath) ?: 'application/octet-stream');

        $headers = [
            'Content-Type'            => $mime,
            'Cache-Control'           => 'public, max-age=86400',
            'X-Content-Type-Options'  => 'nosniff',
        ];

        // SVG hardening: even if sanitizer passes, restrict active content via CSP
        if ($ext === 'svg') {
            $headers['Content-Security-Policy'] = "default-src 'none'; style-src 'unsafe-inline'; img-src data:;";
        }

        return response()->file($resolvedPath, $headers);
    }
}
