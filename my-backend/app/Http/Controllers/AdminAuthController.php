<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;

class AdminAuthController extends Controller
{
    /**
     * Administrator login.
     * Supports both Admin and Super Admin.
     */
    public function login(Request $request): JsonResponse
    {
        // Validate login credentials.
        $validated = $request->validate([
            'email' => [
                'required',
                'email',
                'max:255',
            ],

            'password' => [
                'required',
                'string',
            ],
        ]);

        // Normalize email address.
        $email = Str::lower(trim($validated['email']));

        // Find administrator account.
        $user = User::where('email', $email)->first();

        // Verify credentials.
        if (
            !$user ||
            !Hash::check($validated['password'], $user->password)
        ) {
            return response()->json([
                'success' => false,
                'message' => 'The provided credentials are incorrect.',
            ], 401);
        }

        // Check administrator role.
        if (!$user->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'You do not have administrator access.',
            ], 403);
        }

        // Check account approval.
        if (!$user->isApproved()) {
            return response()->json([
                'success' => false,
                'message' => 'Your administrator account has not been approved.',
            ], 403);
        }

        // Check email verification.
        if (!$user->hasVerifiedEmail()) {
            return response()->json([
                'success' => false,
                'message' => 'Please verify your email before logging in.',
            ], 403);
        }

        // Authenticate administrator using Laravel web guard.
        Auth::guard('web')->login($user);

        // Regenerate session ID for security.
        $request->session()->regenerate();

        return response()->json([
            'success' => true,
            'message' => 'Login successful.',

            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $user->role,
                'approved_at' => $user->approved_at,
                'email_verified_at' => $user->email_verified_at,
            ],
        ], 200);
    }

    /**
     * Administrator logout.
     */
    public function logout(Request $request): JsonResponse
    {
        // Log out authenticated administrator.
        Auth::guard('web')->logout();

        // Invalidate existing session.
        $request->session()->invalidate();

        // Regenerate CSRF token.
        $request->session()->regenerateToken();

        return response()->json([
            'success' => true,
            'message' => 'Logout successful.',
        ], 200);
    }
}
