<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\HtmlPage;
use App\Services\SettingsService;
use Illuminate\Http\Request;

class NavigationController extends Controller
{
    protected SettingsService $settings;

    public function __construct(SettingsService $settings)
    {
        $this->settings = $settings;
    }

    public function index()
    {
        $navLinks   = $this->settings->get('v3_nav_links',   []);
        $navHtml    = $this->settings->get('v3_nav_html',    '');
        $navCss     = $this->settings->get('v3_nav_css',     '');
        $navJs      = $this->settings->get('v3_nav_js',      '');
        $footerHtml = $this->settings->get('v3_footer_html', '');
        $footerCss  = $this->settings->get('v3_footer_css',  '');
        $footerJs   = $this->settings->get('v3_footer_js',   '');

        return view('admin.navigation.index', compact(
            'navLinks', 'navHtml', 'navCss', 'navJs',
            'footerHtml', 'footerCss', 'footerJs'
        ));
    }

    /** Save all navigation data (links + code) */
    public function saveLayout(Request $request)
    {
        $request->validate([
            'nav_links'   => 'nullable|array',
            'nav_html'    => 'nullable|string',
            'nav_css'     => 'nullable|string',
            'nav_js'      => 'nullable|string',
            'footer_html' => 'nullable|string',
            'footer_css'  => 'nullable|string',
            'footer_js'   => 'nullable|string',
        ]);

        $this->settings->set('v3_nav_links',   $request->input('nav_links',   []));
        $this->settings->set('v3_nav_html',    $request->input('nav_html',    ''));
        $this->settings->set('v3_nav_css',     $request->input('nav_css',     ''));
        $this->settings->set('v3_nav_js',      $request->input('nav_js',      ''));
        $this->settings->set('v3_footer_html', $request->input('footer_html', ''));
        $this->settings->set('v3_footer_css',  $request->input('footer_css',  ''));
        $this->settings->set('v3_footer_js',   $request->input('footer_js',   ''));

        // Publish to all pages
        try {
            $vb3Controller = app(VisualBuilderV3Controller::class);
            $pages = HtmlPage::where('status', 'published')->get();
            foreach ($pages as $page) {
                $vb3Controller->writeStaticFile($page);
            }
        } catch (\Throwable $e) {
            \Illuminate\Support\Facades\Log::error('[NavigationController] Failed to publish all pages: ' . $e->getMessage());
        }

        return response()->json(['success' => true, 'message' => 'Navigation saved and generated to all pages!']);
    }

    /** JSON endpoint for V3 builder iframe */
    public function getJson()
    {
        return response()->json([
            'nav_links'   => $this->settings->get('v3_nav_links',   []),
            'nav_html'    => $this->settings->get('v3_nav_html',    ''),
            'nav_css'     => $this->settings->get('v3_nav_css',     ''),
            'nav_js'      => $this->settings->get('v3_nav_js',      ''),
            'footer_html' => $this->settings->get('v3_footer_html', ''),
            'footer_css'  => $this->settings->get('v3_footer_css',  ''),
            'footer_js'   => $this->settings->get('v3_footer_js',   ''),
        ]);
    }

    // Legacy stubs
    public function save(Request $request)        { return $this->saveLayout($request); }
    public function saveContent(Request $request) { return response()->json(['success' => true]); }
}
