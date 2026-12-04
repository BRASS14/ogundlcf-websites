<?php

namespace App\Http\Controllers;

use App\Models\Executive;
use Illuminate\Http\Request;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Storage;

class ExecutiveController extends Controller
{
    // Public: Display all fellowship executives
    public function publicIndex(): JsonResponse
    {
        $executives = Executive::query()
            ->orderByDesc('year')
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get();

        return response()->json([
            'success' => true,
            'executives' => $executives,
        ]);
    }

    // Admin: Display all executives
    public function index(): JsonResponse
    {
        $executives = Executive::query()
            ->orderByDesc('year')
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get();

        return response()->json([
            'success' => true,
            'executives' => $executives,
        ]);
    }

    // Admin: Add a new executive
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'year' => ['required', 'integer', 'min:2000', 'max:2200'],

            'name' => ['required', 'string', 'max:255'],

            'position' => ['required', 'string', 'max:255'],

            'photo' => [
                'required',
                'image',
                'mimes:jpg,jpeg,png,webp',
                'max:5120',
            ],

            'sort_order' => [
                'nullable',
                'integer',
                'min:0',
            ],
        ]);

        $validated['photo'] = $request
            ->file('photo')
            ->store('executives', 'public');

        $executive = Executive::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Executive added successfully.',
            'executive' => $executive,
        ], 201);
    }

    // Admin: Update an executive
    public function update(
        Request $request,
        Executive $executive
    ): JsonResponse {
        $validated = $request->validate([
            'year' => ['required', 'integer', 'min:2000', 'max:2200'],

            'name' => ['required', 'string', 'max:255'],

            'position' => ['required', 'string', 'max:255'],

            'photo' => [
                'nullable',
                'image',
                'mimes:jpg,jpeg,png,webp',
                'max:5120',
            ],

            'sort_order' => [
                'nullable',
                'integer',
                'min:0',
            ],
        ]);

        $oldPhoto = $executive->photo;

        if ($request->hasFile('photo')) {
            $validated['photo'] = $request
                ->file('photo')
                ->store('executives', 'public');
        }

        $executive->update($validated);

        // Delete the previous photograph after successful update
        if (
            $request->hasFile('photo') &&
            $oldPhoto
        ) {
            Storage::disk('public')->delete($oldPhoto);
        }

        return response()->json([
            'success' => true,
            'message' => 'Executive updated successfully.',
            'executive' => $executive->fresh(),
        ]);
    }

    // Admin: Delete an executive
    public function destroy(Executive $executive): JsonResponse
    {
        $photo = $executive->photo;

        $executive->delete();

        if ($photo) {
            Storage::disk('public')->delete($photo);
        }

        return response()->json([
            'success' => true,
            'message' => 'Executive deleted successfully.',
        ]);
    }
}
