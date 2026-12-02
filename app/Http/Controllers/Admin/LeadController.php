<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ChatbotFollowUp;
use App\Models\ChatbotLead;
use App\Models\ChatbotLeadNote;
use Illuminate\Http\Request;

final class LeadController extends Controller
{
    public function index(Request $request)
    {
        return view('admin.leads', [
            'leads' => ChatbotLead::query()
                ->when($request->query('stage'), fn ($q, $s) => $q->where('stage', $s))
                ->when($request->query('priority'), fn ($q, $p) => $q->where('priority', $p))
                ->orderByDesc('score')->orderByDesc('created_at')
                ->paginate(25),
        ]);
    }

    public function show(ChatbotLead $lead)
    {
        return view('admin.lead', [
            'lead'      => $lead->load(['request', 'conversation.messages', 'followups', 'notes']),
        ]);
    }

    public function update(Request $request, ChatbotLead $lead)
    {
        $validated = $request->validate([
            'stage'       => ['nullable', 'in:new_lead,contacted,requirements_collected,quotation_preparation,quotation_sent,negotiation,booking_confirmed,completed,lost'],
            'priority'    => ['nullable', 'in:low,normal,high,urgent'],
            'assigned_to' => ['nullable', 'integer', 'exists:users,id'],
        ]);

        $lead->update(array_filter($validated, fn ($v) => $v !== null));

        return back()->with('status', __('Prospect mis à jour.'));
    }

    public function addFollowUp(Request $request, ChatbotLead $lead)
    {
        $validated = $request->validate([
            'notes'  => ['required', 'string', 'max:2000'],
            'due_at' => ['nullable', 'date'],
        ]);

        ChatbotFollowUp::create([
            'lead_id'     => $lead->id,
            'assigned_to' => $request->user()->id,
            'status'      => 'scheduled',
            'due_at'      => $validated['due_at'] ?? now()->addDay(),
            'notes'       => $validated['notes'],
        ]);

        ChatbotLeadNote::create([
            'lead_id' => $lead->id,
            'user_id' => $request->user()->id,
            'body'    => 'Suivi planifié : '.$validated['notes'],
        ]);

        return back()->with('status', __('Suivi planifié.'));
    }
}
