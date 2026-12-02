<?php

namespace App\Http\Controllers;

use App\Models\ChatbotKnowledge;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Validator;

/**
 * Serves the preserved public page set (same URLs & SEO structure as before).
 */
final class PageController extends Controller
{
    public function prestations()  { return $this->page('pages.prestations', 'Prestations & Packs', 'Prestations sur devis · De 10 à 1 000 invités'); }
    public function specialites()  { return $this->page('pages.specialites', 'Spécialités', 'Cuisine camerounaise, africaine et européenne · Sur devis'); }
    public function takeaways()    { return $this->page('pages.takeaway', 'Vente à emporter & Livraison', 'Livraison de repas, service sur place et location de matériel'); }
    public function takeaway()     { return $this->takeaways(); }
    public function gallery()      { return $this->page('pages.gallery', 'Photos – Vidéos'); }
    public function about()        { return $this->page('pages.about', 'Qui sommes nous?'); }
    public function contact()      { return $this->page('pages.contact', 'Contactez-nous!'); }
    public function legal()        { return $this->page('pages.legal', 'Mentions légales', null, true); }
    public function privacy()      { return $this->page('pages.privacy', 'Politique de confidentialité', null, true); }
    public function conditions()   { return $this->page('pages.conditions', 'Conditions de réservation', null, true); }

    public function events(string $universe)
    {
        $universe = in_array($universe, ['prive', 'pro', 'asso'], true) ? $universe : 'prive';
        $event = \App\Models\ChatbotKnowledge::where('is_published', true)
            ->where('category', 'event.'.$universe)->first();

        return $this->page('pages.event', 'Événements', null, false, ['universe' => $universe, 'event' => $event]);
    }

    public function faq()
    {
        return $this->page('pages.faq', 'Questions fréquentes', null, false, [
            'faqs' => ChatbotKnowledge::where('is_published', true)->where('category', 'faq')->orderBy('priority')->get(),
        ]);
    }

    public function quote()
    {
        return $this->page('pages.quote', 'Demander un devis', null, false, [
            'formules' => ChatbotKnowledge::where('is_published', true)->where('category', 'formule')->orderBy('priority')->get(),
        ]);
    }

    public function thanks(Request $request)
    {
        return $this->page('pages.thanks', 'Merci !', null, true, ['ref' => $request->query('ref', '')]);
    }

    /** Contact form — server-side validation, honeypot, staff notification. */
    public function submitContact(Request $request)
    {
        if (filled($request->input('_gotcha'))) {
            return back();
        }

        Validator::make($request->all(), [
            'name'    => ['required', 'string', 'max:120'],
            'email'   => ['required', 'email', 'max:180'],
            'phone'   => ['required', 'string', 'max:32'],
            'message' => ['required', 'string', 'max:2000'],
        ])->validate();

        $data = $request->only(['name', 'email', 'phone', 'message']);

        $recipient = config('chatbot.notifications.email');
        if (filled($recipient)) {
            Mail::raw(
                "Nouveau message de contact — Royal Flavor by AFA\n\n".
                "Nom : {$data['name']}\nE-mail : {$data['email']}\nTéléphone : {$data['phone']}\n\n{$data['message']}",
                function ($mail) use ($recipient, $data) {
                    $mail->to($recipient)->replyTo($data['email'])->subject('[Contact] '.$data['name']);
                }
            );
        }

        return back()->with('status', __('Merci ! Votre message a bien été envoyé, nous vous répondrons rapidement.'));
    }

    /** Quote form — creates a Customer + Booking enquiry with a unique reference. */
    public function submitQuote(Request $request)
    {
        if (filled($request->input('website'))) {
            return back();
        }

        $validated = Validator::make($request->all(), [
            'full_name'    => ['required', 'string', 'max:120'],
            'phone'        => ['required', 'string', 'max:32'],
            'email'        => ['nullable', 'email', 'max:180'],
            'event_type'   => ['required', 'in:prive,pro,asso'],
            'event_date'   => ['nullable', 'date', 'after:today'],
            'city'         => ['required', 'string', 'max:120'],
            'guest_count'  => ['required', 'integer', 'min:10', 'max:1000'],
            'message'      => ['nullable', 'string', 'max:2000'],
        ])->validate();

        $phone = preg_replace('/[^\d+]/', '', $validated['phone']);
        if (! preg_match('/^(?:\+?237)?6\d{8}$/', $phone)) {
            return back()->withErrors(['phone' => 'Numéro camerounais invalide (ex. 6 95 51 15 34).'])->withInput();
        }

        $customer = Customer::updateOrCreate(['phone' => $phone], [
            'full_name' => $validated['full_name'],
            'email'     => $validated['email'] ?? null,
        ]);

        $reference = $this->reference();

        $booking = Booking::create([
            'customer_id'  => $customer->id,
            'reference'    => $reference,
            'event_type'   => $validated['event_type'],
            'event_date'   => $validated['event_date'] ?? null,
            'city'         => $validated['city'],
            'guest_count'  => $validated['guest_count'],
            'special_instructions' => $validated['message'] ?? null,
            'source'       => 'website',
            'status'       => 'new_enquiry',
        ]);

        $recipient = config('chatbot.notifications.email');
        if (filled($recipient)) {
            Mail::raw(
                "Nouvelle demande de devis — Réf. {$reference}\n\n".
                "Nom : {$validated['full_name']}\nTéléphone : {$phone}\n".
                "Type : {$validated['event_type']}\nDate : ".($validated['event_date'] ?? '—')."\n".
                "Ville : {$validated['city']}\nInvités : {$validated['guest_count']}\n\n".
                $request->input('message'),
                function ($mail) use ($recipient, $reference) {
                    $mail->to($recipient)->subject("[Devis {$reference}] Nouvelle demande");
                }
            );
        }

        return redirect()->route('thanks', ['ref' => $reference])
            ->with('status', 'Votre demande a bien été enregistrée.');
    }

    private function reference(): string
    {
        do {
            $ref = 'RF-'.now()->format('Ymd').'-'.strtoupper(\Illuminate\Support\Str::random(4, '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'));
        } while (Booking::where('reference', $ref)->exists());

        return $ref;
    }

    private function page(string $view, string $title, ?string $subtitle = null, bool $noindex = false, array $data = [])
    {
        $data['pageTitle'] = $title;
        $data['subtitle']  = $subtitle;

        return view($view, $data)->with('title', $title.' – Royal Flavor by AFA')
            ->with('noindex', $noindex);
    }
}
