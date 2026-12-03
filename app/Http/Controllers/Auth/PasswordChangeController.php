<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\Rules\Password as PasswordRule;
use Illuminate\View\View;

final class PasswordChangeController extends Controller
{
    public function show(): View
    {
        return view('auth.change-password');
    }

    public function update(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'current_password' => ['required', 'current_password'],
            'password'         => ['required', 'confirmed', PasswordRule::min(12)->letters()->numbers()->mixedCase()->symbols()],
        ]);

        $request->user()->update([
            'password'              => Hash::make($validated['password']),
            'must_change_password'  => false,
        ]);

        return redirect()->route('admin.dashboard')
            ->with('status', __('Mot de passe changé avec succès. Bienvenue dans votre backoffice.'));
    }
}
