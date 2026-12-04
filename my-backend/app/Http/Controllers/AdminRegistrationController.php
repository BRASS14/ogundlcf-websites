<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\ValidationException;

class AdminRegistrationController extends Controller
{
    /**
     * Register a new administrator.
     * Only authenticated Super Admins can access this method.
     */
    public function store(Request $request)
    {
        // Validate registration details.
        $validated = $request->validate([
            'name' => [
                'required',
                'string',
                'max:255',
            ],

            'email' => [
                'required',
                'email',
                'max:255',
                'unique:users,email',
            ],

            'password' => [
                'required',
                'string',
                'min:12',
                'confirmed',
            ],
        ]);

        // Normalize email address.
        $email = strtolower(trim($validated['email']));

        // Double-check that the email is not already registered.
        if (User::where('email', $email)->exists()) {
            throw ValidationException::withMessages([
                'email' => [
                    'This email address is already registered.',
                ],
            ]);
        }

        // Create the administrator account.
        $admin = new User();

        $admin->name = $validated['name'];
        $admin->email = $email;

        // The User model's hashed cast handles password hashing.
        $admin->password = $validated['password'];

        // Assign administrator privileges.
        $admin->role = 'admin';

        // Automatically approve the administrator.
        $admin->approved_at = now();

        // Email must be verified before login.
        $admin->email_verified_at = null;

        $admin->save();

        // Send email verification notification.
        try {

            $admin->sendEmailVerificationNotification();

        } catch (\Throwable $exception) {

            report($exception);

            return response()->json([
                'message' => 'Administrator account created, but the verification email could not be sent. Please check your mail configuration and resend the verification email.',
                'user' => [
                    'id' => $admin->id,
                    'name' => $admin->name,
                    'email' => $admin->email,
                    'role' => $admin->role,
                    'approved_at' => $admin->approved_at,
                    'email_verified_at' => null,
                ],
            ], 201);
        }

        return response()->json([
            'success' => true,
            'message' => 'Administrator registered successfully. An email verification link has been sent.',
            'user' => [
                'id' => $admin->id,
                'name' => $admin->name,
                'email' => $admin->email,
                'role' => $admin->role,
                'approved_at' => $admin->approved_at,
                'email_verified_at' => null,
            ],
        ], 201);
    }
}
