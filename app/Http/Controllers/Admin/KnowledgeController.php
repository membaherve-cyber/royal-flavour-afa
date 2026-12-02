<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ChatbotKnowledge;
use Illuminate\Http\Request;
use Illuminate\Support\Str;

final class KnowledgeController extends Controller
{
    public function index(Request $request)
    {
        return view('admin.knowledge', [
            'entries' => ChatbotKnowledge::when(
                    $request->query('category'),
                    fn ($q, $c) => $q->where('category', $c)
                )
                ->withTrashed()
                ->orderBy('category')->orderBy('priority')
                ->paginate(25),
            'categories' => $this->categories(),
        ]);
    }

    public function store(Request $request)
    {
        $validated = $this->validated($request);
        $validated['source'] = 'admin';
        $validated['updated_by'] = $request->user()->id;

        ChatbotKnowledge::create($validated);

        return back()->with('status', __('Entrée ajoutée.'));
    }

    public function update(Request $request, ChatbotKnowledge $entry)
    {
        $entry->update($this->validated($request) + ['updated_by' => $request->user()->id]);

        return back()->with('status', __('Entrée mise à jour.'));
    }

    public function destroy(ChatbotKnowledge $entry)
    {
        $entry->delete();

        return back()->with('status', __('Entrée supprimée.'));
    }

    public function togglePublish(ChatbotKnowledge $entry)
    {
        $entry->update(['is_published' => ! $entry->is_published]);

        return back()->with('status', $entry->is_published ? __('Publiée.') : __('Dépubliée.'));
    }

    private function validated(Request $request): array
    {
        $data = $request->validate([
            'category'     => ['required', 'string', 'max:64'],
            'title'        => ['required', 'string', 'max:180'],
            'body_fr'      => ['required', 'string'],
            'body_en'      => ['nullable', 'string'],
            'keywords'     => ['nullable', 'string'],
            'priority'     => ['nullable', 'integer', 'min:0', 'max:1000'],
        ]);

        $data['keywords'] = collect(preg_split('/[,;\n]/', (string) ($data['keywords'] ?? '')))
            ->map(fn ($k) => trim(mb_strtolower($k)))
            ->filter()->values()->all();

        $data['priority'] = (int) ($data['priority'] ?? 100);

        return $data;
    }

    /** @return string[] */
    private function categories(): array
    {
        return [
            'company', 'services', 'menu', 'menu_signature', 'formule',
            'event.prive', 'event.pro', 'event.asso',
            'booking', 'quotation', 'payment', 'faq', 'policy', 'cuisine.traditional',
        ];
    }
}
