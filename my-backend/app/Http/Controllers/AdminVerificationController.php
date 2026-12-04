<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\JsonResponse;

class AdminVerificationController extends Controller
{
    /**
     * Verify an approved administrator's email address.
     */
    public function verify(
        Request $request,
        int $id,
        string $hash
    ): RedirectResponse|JsonResponse {

        // Validate the temporary signed URL.
        if (!$request->hasValidSignature()) {
            return response()->json([
                'success' => false,
                'message' => 'This verification link is invalid or has expired.',
            ], 403);
        }

        // Find the administrator.
        $user = User::find($id);

        if (!$user) {
            return response()->json([
                'success' => false,
                'message' => 'Administrator account not found.',
            ], 404);
        }

        // Confirm administrator role.
        if (!$user->isAdmin()) {
            return response()->json([
                'success' => false,
                'message' => 'This account is not an administrator.',
            ], 403);
        }

        // Ensure the account is approved.
        if (!$user->isApproved()) {
            return response()->json([
                'success' => false,
                'message' => 'This administrator account is not approved.',
            ], 403);
        }

        // Verify that the URL hash matches the user's email.
        if (!hash_equals(sha1($user->getEmailForVerification()), $hash)) {
            return response()->json([
                'success' => false,
                'message' => 'Invalid email verification link.',
            ], 403);
        }

        // Verify email if it has not already been verified.
        if (!$user->hasVerifiedEmail()) {
            $user->markEmailAsVerified();
        }

        // Redirect to frontend login page.
        $frontendUrl = rtrim(
            config('app.frontend_url', 'http://localhost:3000'),
            '/'
        );

        return redirect(
            $frontendUrl . '/admin/login?verified=1'
        );
    }
}
