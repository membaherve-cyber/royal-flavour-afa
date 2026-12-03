<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

/**
 * Forces users with must_change_password = true to change their password
 * before accessing any backoffice page other than the password change form.
 */
final class EnsurePasswordChanged
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if (! $user || ! $user->must_change_password) {
            return $next($request);
        }

        // Allow the password change route and logout
        if ($request->routeIs('password.change') || $request->routeIs('password.update') || $request->routeIs('logout')) {
            return $next($request);
        }

        return redirect()->route('password.change')
            ->with('warning', __('Veuillez changer votre mot de passe avant de continuer.'));
    }
}
