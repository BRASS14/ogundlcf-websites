<?php

namespace App\Http\Controllers;

use App\Models\Testimony;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class TestimonyController extends Controller
{
    public function publicIndex()
    {
        $testimonies = Testimony::where('is_published', true)
            ->latest()
            ->get();

        return response()->json([
            'success' => true,
            'testimonies' => $testimonies,
        ]);
    }

    public function index()
    {
        return response()->json([
            'success' => true,
            'testimonies' => Testimony::latest()->get(),
        ]);
    }

    private function validateTestimony(Request $request): array
    {
        return $request->validate([
            'full_name' => 'required|string|max:255',
            'description' => 'required|string|max:10000',
            'event_place' => 'required|string|max:255',
            'picture' => 'nullable|image|mimes:jpg,jpeg,png,webp|max:5120',
            'is_published' => 'sometimes|boolean',
        ]);
    }

    public function store(Request $request)
    {
        $data = $this->validateTestimony($request);
        $data['is_published'] = $request->boolean('is_published');

        if ($request->hasFile('picture')) {
            $data['picture'] = $request->file('picture')
                ->store('testimonies', 'public');
        }

        try {
            $testimony = Testimony::create($data);
        } catch (\Throwable $e) {
            if (!empty($data['picture'])) {
                Storage::disk('public')->delete($data['picture']);
            }

            throw $e;
        }

        return response()->json([
            'success' => true,
            'message' => 'Testimony created successfully.',
            'testimony' => $testimony,
        ], 201);
    }

    public function update(Request $request, Testimony $testimony)
    {
        $data = $this->validateTestimony($request);

        if ($request->has('is_published')) {
            $data['is_published'] = $request->boolean('is_published');
        }

        $oldPicture = $testimony->picture;

        if ($request->hasFile('picture')) {
            $data['picture'] = $request->file('picture')
                ->store('testimonies', 'public');
        }

        try {
            $testimony->update($data);
        } catch (\Throwable $e) {
            if (!empty($data['picture'])) {
                Storage::disk('public')->delete($data['picture']);
            }

            throw $e;
        }

        if (
            isset($data['picture']) &&
            $oldPicture &&
            $oldPicture !== $data['picture']
        ) {
            Storage::disk('public')->delete($oldPicture);
        }

        return response()->json([
            'success' => true,
            'message' => 'Testimony updated successfully.',
            'testimony' => $testimony->fresh(),
        ]);
    }

    public function destroy(Testimony $testimony)
    {
        $picture = $testimony->picture;

        $testimony->delete();

        if ($picture) {
            Storage::disk('public')->delete($picture);
        }

        return response()->json([
            'success' => true,
            'message' => 'Testimony deleted successfully.',
        ]);
    }
}
