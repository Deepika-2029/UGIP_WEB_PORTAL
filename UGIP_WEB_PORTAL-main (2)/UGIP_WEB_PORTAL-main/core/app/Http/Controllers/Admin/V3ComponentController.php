<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\V3Component;
use Illuminate\Http\Request;

class V3ComponentController extends Controller
{
    public function index()
    {
        $components = V3Component::orderBy('category')->orderBy('name')->get();
        return view('admin.visual-builder-v3.components', compact('components'));
    }

    public function store(Request $request)
    {
        try {
            $request->validate([
                'name' => 'required|string|max:255',
                'category' => 'required|string|max:255',
            ]);

            $component = V3Component::create([
                'name' => $request->name,
                'category' => $request->category,
                'base_html' => $request->base_html ?? '',
                'base_css' => $request->base_css ?? '',
                'base_js' => $request->base_js ?? '',
            ]);

            return response()->json(['success' => true, 'component' => $component]);
        } catch (\Illuminate\Validation\ValidationException $e) {
            return response()->json(['success' => false, 'message' => collect($e->errors())->first()[0]]);
        } catch (\Throwable $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage() . ' in ' . $e->getFile() . ':' . $e->getLine()]);
        }
    }

    public function update(Request $request, $id)
    {
        try {
            $component = V3Component::findOrFail($id);
            $component->update($request->all());
            return response()->json(['success' => true, 'component' => $component]);
        } catch (\Throwable $e) {
            return response()->json(['success' => false, 'message' => $e->getMessage()]);
        }
    }

    public function destroy($id)
    {
        V3Component::findOrFail($id)->delete();
        return response()->json(['success' => true]);
    }

    // For the editor dropdown/list
    public function list()
    {
        $components = V3Component::orderBy('category')->get()->groupBy('category');
        return response()->json($components);
    }
}
