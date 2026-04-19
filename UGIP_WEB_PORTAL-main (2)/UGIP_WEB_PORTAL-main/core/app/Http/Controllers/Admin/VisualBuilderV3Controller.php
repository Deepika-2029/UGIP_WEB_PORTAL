<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\HtmlPage;
use App\Services\SettingsService;
use App\Services\GlobalStringService;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\File;

/**
 * Visual Builder V3 — Raw HTML Page Editor
 *
 * Pages are pure HTML wrapped automatically with nav + footer from Settings.
 * No CSS/JS isolation. Bootstrap 5 is global. No components library.
 */
class VisualBuilderV3Controller extends Controller
{
    public function __construct(protected SettingsService $settings) {}

    // ─── PAGES LIST ────────────────────────────────────────────────────────────
    public function pages()
    {
        $pages = HtmlPage::orderByDesc('updated_at')->get();
        $components = \App\Models\V3Component::orderBy('category')->orderBy('name')->get();
        return view('admin.visual-builder-v3.pages', compact('pages', 'components'));
    }

    // ─── EDITOR UI ──────────────────────────────────────────────────────────────
    public function editPage(?string $slug = null)
    {
        $page = null;
        if ($slug) {
            $page = HtmlPage::where('slug', $slug)->first();
            if (!$page) abort(404);
        }

        $settings = $this->settings->all();
        $globalStrings = $settings['global_strings'] ?? [];
        if (is_string($globalStrings)) {
            $globalStrings = json_decode($globalStrings, true) ?? [];
        }
        
        $navHtml = $this->settings->get('v3_nav_html', '');
        $footerHtml = $this->settings->get('v3_footer_html', '');
        
        $globalCss = trim($this->settings->get('v3_global_css', ''));
        // Migrate legacy split CSS if global is empty
        if (empty($globalCss)) {
            $legacyNavCss = trim($this->settings->get('v3_nav_css', ''));
            $legacyFootCss = trim($this->settings->get('v3_footer_css', ''));
            $globalCss = trim($legacyNavCss . "\n\n" . $legacyFootCss);
        }

        return view('admin.visual-builder-v3.editor', compact('page', 'globalStrings', 'navHtml', 'footerHtml', 'globalCss'));
    }

    // ─── SAVE PAGE ──────────────────────────────────────────────────────────────
    public function savePage(Request $request): JsonResponse
    {
        try {
            $data = $request->validate([
                'page_id'          => 'nullable|integer',
                'title'            => 'required|string|max:255',
                'slug'             => 'nullable|string|max:200',
                'meta_title'       => 'nullable|string|max:255',
                'meta_description' => 'nullable|string|max:500',
                'base_html'        => 'nullable|string|max:20000000',
                'nav_html'         => 'nullable|string|max:5000000',
                'footer_html'      => 'nullable|string|max:5000000',
                'base_css'         => 'nullable|string|max:5000000',
                'global_css'       => 'nullable|string|max:5000000',
                'base_js'          => 'nullable|string|max:5000000',
                'head_code'        => 'nullable|string|max:5000000',
                'end_code'         => 'nullable|string|max:5000000',
                'use_bootstrap'    => 'nullable|integer',
                'publish'          => 'nullable|boolean',
            ]);

            $slug = $data['slug']
                ? Str::slug($data['slug'])
                : Str::slug($data['title'] ?? 'page-' . time());

            $existingId = $data['page_id'] ?? null;
            $baseSlug = $slug;
            $counter  = 1;
            while (
                HtmlPage::where('slug', $slug)
                    ->when($existingId, fn($q) => $q->where('id', '!=', $existingId))
                    ->exists()
            ) {
                $slug = $baseSlug . '-' . $counter++;
            }

            $page = $existingId ? HtmlPage::find($existingId) : new HtmlPage();
            if (!$page) return response()->json(['success' => false, 'message' => 'Page not found'], 404);

            $page->title            = $data['title'] ?? $page->title;
            $page->slug             = $slug;
            $page->meta_title       = $data['meta_title'] ?? $page->meta_title;
            $page->meta_description = $data['meta_description'] ?? $page->meta_description;
            $page->base_html        = $data['base_html'] ?? $page->base_html;
            $page->base_css         = $data['base_css'] ?? '';
            $page->base_js          = $data['base_js'] ?? '';
            $page->head_code        = $data['head_code'] ?? $page->head_code;
            $page->end_code         = $data['end_code'] ?? $page->end_code;
            $page->use_bootstrap    = $data['use_bootstrap'] ?? 1;

            // If publish flag is set, mark page as published
            if (!empty($data['publish'])) {
                $page->status = 'published';
            }

            $page->save();

            $globalChanged = false;
            if (isset($data['nav_html']) && $data['nav_html'] !== $this->settings->get('v3_nav_html')) {
                $this->settings->set('v3_nav_html', $data['nav_html']);
                $globalChanged = true;
            }
            if (isset($data['footer_html']) && $data['footer_html'] !== $this->settings->get('v3_footer_html')) {
                $this->settings->set('v3_footer_html', $data['footer_html']);
                $globalChanged = true;
            }
            if (isset($data['global_css']) && $data['global_css'] !== $this->settings->get('v3_global_css')) {
                $this->settings->set('v3_global_css', $data['global_css']);
                $globalChanged = true;
            }
            if (isset($data['global_js']) && $data['global_js'] !== $this->settings->get('v3_global_js')) {
                $this->settings->set('v3_global_js', $data['global_js']);
                $globalChanged = true;
            }

            // Always regenerate static file so page content is up-to-date on the frontend
            $this->writeStaticFile($page);

            if ($globalChanged) {
                // If global header/footer changed, we must rebuild ALL other published pages!
                $allPages = HtmlPage::where('id', '!=', $page->id)->where('status', 'published')->get();
                foreach ($allPages as $otherPage) {
                    $this->writeStaticFile($otherPage);
                }
            }

            $published = $page->status === 'published';
            if ($published) {
                try { \App\Models\HtmlPage::updateSitemap(); } catch (\Throwable $e) {}
            }

            return response()->json([
                'success'   => true,
                'id'        => $page->id,
                'slug'      => $page->slug,
                'published' => $published,
                'message'   => $published ? 'Page saved & published to frontend!' : 'Page saved (draft)!',
            ]);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json(['success' => false, 'message' => collect($e->errors())->first()[0]]);
        } catch (\Throwable $e) {
            $msg = $e->getMessage();
            if (($pos = strpos($msg, '(SQL:')) !== false) {
                $msg = trim(substr($msg, 0, $pos));
            }
            return response()->json(['success' => false, 'message' => 'SQL Error: ' . $msg]);
        }
    }

    // ─── DELETE PAGE ────────────────────────────────────────────────────────────
    public function destroyPage(int $id): JsonResponse
    {
        $page = HtmlPage::findOrFail($id);
        $slug = $page->slug;

        // Delete pages/{slug}/ directory (the only write location since v3 refactor)
        $pageDir = public_path("/pages/{$slug}");
        if (File::isDirectory($pageDir)) {
            File::deleteDirectory($pageDir);
        }

        $page->delete();
        try { \App\Models\HtmlPage::updateSitemap(); } catch (\Throwable $e) {}

        return response()->json(['success' => true]);
    }

    // ─── SET HOME PAGE ──────────────────────────────────────────────────────────
    public function setHome(int $id)
    {
        HtmlPage::query()->update(['is_home' => false]);
        $page = HtmlPage::findOrFail($id);
        $page->update(['is_home' => true]);

        $this->writeStaticFile($page);

        // Write .home-slug file so index.php knows which page is home
        try {
            $publicBase = public_path();
            File::put($publicBase . '/pages/.home-slug', $page->slug);
        } catch (\Throwable $e) {
            \Illuminate\Support\Facades\Log::warning('[VB3] setHome slug file failed: ' . $e->getMessage());
        }

        try { \App\Models\HtmlPage::updateSitemap(); } catch (\Throwable $e) {}

        return response()->json(['success' => true]);
    }

    // ─── WRITE STATIC FILE ──────────────────────────────────────────────────────
    /**
     * Builds a complete standalone HTML file for a page.
     * Automatically injects:
     *  - Nav HTML (header.html) before body content
     *  - Footer HTML (footer.html) after body content
     *  - Nav CSS + Footer CSS + Global CSS + Page CSS → style.css
     *  - Nav JS  + Footer JS  + Global JS  + Page JS  → script.js
     *
     * This means you only need to paste your nav/footer HTML+CSS+JS into
     * Navigation > Save once — all pages update automatically.
     */
    public function writeStaticFile(HtmlPage $page): void
    {
        try {
            $publicBase = public_path();
            $pageDir    = $publicBase . '/pages/' . $page->slug;
            File::ensureDirectoryExists($pageDir);

            $bsCss = $page->use_bootstrap
                ? '<link rel="stylesheet" href="/assets/bootstrap/bootstrap.min.css">'
                : '';
            $bsJs = $page->use_bootstrap
                ? '<script src="/assets/bootstrap/bootstrap.bundle.min.js"></script>'
                : '';

            $headCode = $page->head_code ?? '';
            $endCode  = $page->end_code  ?? '';
            $slug     = $page->slug;
            $bodyHtml = $page->base_html ?? '';

            // ── Page Title ──────────────────────────────────────────────────────
            $siteBrowserTitle = trim($this->settings->get('site_browser_title', ''));
            $rawPageTitle     = $page->meta_title ?: $page->title;
            $fullTitle        = $siteBrowserTitle
                ? e($rawPageTitle) . ' — ' . e($siteBrowserTitle)
                : e($rawPageTitle);

            // ── Meta Description ────────────────────────────────────────────────
            $siteMetaDesc = trim($this->settings->get('site_meta_description', ''));
            $desc = e($page->meta_description ?: $siteMetaDesc);

            // ── Favicon ─────────────────────────────────────────────────────────
            $faviconUrl = trim($this->settings->get('site_favicon', ''));
            $faviconTag = $faviconUrl
                ? '<link rel="icon" href="' . e($faviconUrl) . '">'
                : '';

            // ── Auto-bundle Nav & Footer assets from Navigation settings ─────────
            $navHtml    = trim($this->settings->get('v3_nav_html',    ''));
            $footerHtml = trim($this->settings->get('v3_footer_html', ''));
            $navCss     = trim($this->settings->get('v3_nav_css',     ''));
            $navJs      = trim($this->settings->get('v3_nav_js',      ''));
            $footerCss  = trim($this->settings->get('v3_footer_css',  ''));
            $footerJs   = trim($this->settings->get('v3_footer_js',   ''));
            $globalCss  = trim($this->settings->get('v3_global_css',  ''));
            $globalJs   = trim($this->settings->get('v3_global_js',   ''));

            // Merged CSS: nav → footer → global → page-specific
            $allCss = ltrim(implode("\n", array_filter([
                $navCss, $footerCss, $globalCss, $page->base_css ?? ''
            ])));

            // Merged JS: nav → footer → global → page-specific
            // Strip HTML comments that users may accidentally paste in
            $rawJs = implode("\n", array_filter([
                $navJs, $footerJs, $globalJs, $page->base_js ?? ''
            ]));
            $allJs = ltrim(preg_replace('/<!--[\s\S]*?-->/', '', $rawJs));

            // ── Build Complete HTML Document ────────────────────────────────────
            $vTimestamp = time();

            $html  = '<!DOCTYPE html>' . "\n";
            $html .= '<html lang="en">' . "\n";
            $html .= '<head>' . "\n";
            $html .= '<meta charset="UTF-8">' . "\n";
            $html .= '<meta name="viewport" content="width=device-width, initial-scale=1.0">' . "\n";
            $html .= "<title>{$fullTitle}</title>" . "\n";
            $html .= '<meta name="description" content="' . $desc . '">' . "\n";
            if ($faviconTag) $html .= $faviconTag . "\n";
            $html .= $bsCss . "\n";
            if ($page->use_bootstrap) {
                $html .= '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.3/font/bootstrap-icons.min.css">' . "\n";
            }
            $html .= $headCode . "\n";
            $html .= '<link rel="stylesheet" href="/pages/' . $slug . '/style.css?v=' . $vTimestamp . '">' . "\n";
            $html .= '</head>' . "\n";
            $html .= '<body>' . "\n";

            // ── Auto-inject Nav before page content ─────────────────────────────
            if (!empty($navHtml)) {
                $html .= $navHtml . "\n";
            }

            $html .= $bodyHtml . "\n";

            // ── Auto-inject Footer after page content ───────────────────────────
            if (!empty($footerHtml)) {
                $html .= $footerHtml . "\n";
            }

            $html .= $bsJs . "\n";
            $html .= $endCode . "\n";

            if (!empty($allJs)) {
                $html .= '<script src="/pages/' . $slug . '/script.js?v=' . $vTimestamp . '"></script>' . "\n";
            }

            $html .= '</body>' . "\n";
            $html .= '</html>';

            // ── Resolve [[global_tokens]] before writing to disk ────────────────
            GlobalStringService::flushCache();
            $html = app(GlobalStringService::class)->replace($html);

            // ── Write files to disk ─────────────────────────────────────────────
            File::put($pageDir . '/index.html', $html);
            File::put($pageDir . '/style.css',  $allCss);
            File::put($pageDir . '/script.js',  $allJs);

        } catch (\Throwable $e) {
            \Illuminate\Support\Facades\Log::error('[VB3] Static write failed: ' . $e->getMessage());
        }
    }
}
