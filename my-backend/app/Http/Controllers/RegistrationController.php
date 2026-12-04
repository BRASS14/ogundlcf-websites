<?php

namespace App\Http\Controllers;

use App\Models\Registration;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Validation\Rule;

class RegistrationController extends Controller
{
    /** Public registration submission. */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'name' => ['required', 'string', 'max:150'],
            'date_of_birth' => ['required', 'date', 'before:today'],
            'email' => ['required', 'email:rfc', 'max:190', 'unique:registrations,email'],
            'phone_number' => ['required', 'string', 'max:30'],
            'gender' => ['required', Rule::in(['Male', 'Female'])],
            'denomination' => ['required', 'string', 'max:150'],
            'batch' => ['required', 'string', 'max:30'],
            'year' => ['required', 'integer', 'between:2000,2200'],
            'stream' => ['required', 'string', 'max:30'],
            'ppa' => ['required', 'string', 'max:190'],
            'local_government_deployed_to' => ['required', 'string', 'max:150'],
            'state_of_origin' => ['required', 'string', 'max:100'],
            'course_of_study' => ['required', 'string', 'max:150'],
            'residential_address' => ['required', 'string', 'max:1000'],
            'additional_information' => ['nullable', 'string', 'max:3000'],
        ]);

        do {
            $reference = 'DLCF-' . Str::upper(Str::random(10));
        } while (Registration::where('registration_reference', $reference)->exists());

        $validated['registration_reference'] = $reference;

        $registration = Registration::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Registration submitted successfully.',
            'registration' => $registration,
        ], 201);
    }

    /** Admin list, newest first. */
    public function index(): JsonResponse
    {
        return response()->json([
            'success' => true,
            'registrations' => Registration::query()
                ->latest()
                ->paginate(30),
        ]);
    }

    /** Admin details for a single registration. */
    public function show(Registration $registration): JsonResponse
    {
        return response()->json([
            'success' => true,
            'registration' => $registration,
        ]);
    }

    /** Admin deletion. */
    public function destroy(Registration $registration): JsonResponse
    {
        $registration->delete();

        return response()->json([
            'success' => true,
            'message' => 'Registration deleted successfully.',
        ]);
    }
}
