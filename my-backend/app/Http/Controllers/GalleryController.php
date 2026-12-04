<?php

namespace App\Http\Controllers;

use App\Models\Gallery;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;

class GalleryController extends Controller
{
    private const CATEGORIES = [
        'Sunday Worship Service',
        'Special Programs',
        'Sendforth',
        'Ordination',
    ];

    /**
     * Public gallery. Only published pictures are returned.
     * Optional category query: /api/gallery?category=Sendforth
     */
    public function publicIndex(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'category' => ['sometimes', 'string', Rule::in(self::CATEGORIES)],
        ]);

        $query = Gallery::query()
            ->where('is_published', true)
            ->orderByDesc('event_date')
            ->orderByDesc('id');

        if (!empty($validated['category'])) {
            $query->where('category', $validated['category']);
        }

        return response()->json([
            'success' => true,
            'pictures' => $query->get(),
        ]);
    }

    /** Admin listing. */
    public function index(): JsonResponse
    {
        return response()->json([
            'success' => true,
            'pictures' => Gallery::query()
                ->orderByDesc('event_date')
                ->orderByDesc('id')
                ->paginate(30),
        ]);
    }

    /** Upload between 1 and 10 pictures in one batch. */
    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'category' => ['required', 'string', Rule::in(self::CATEGORIES)],
            'title' => ['nullable', 'string', 'max:150'],
            'event_date' => ['nullable', 'date'],
            'description' => ['nullable', 'string', 'max:5000'],
            'is_published' => ['sometimes', 'boolean'],
            'images' => ['required', 'array', 'min:1', 'max:10'],
            'images.*' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
        ]);

        $created = [];

        try {
            foreach ($request->file('images', []) as $image) {
                $path = $image->store('gallery', 'public');

                $created[] = Gallery::create([
                    'category' => $validated['category'],
                    'title' => $validated['title'] ?? null,
                    'event_date' => $validated['event_date'] ?? null,
                    'description' => $validated['description'] ?? null,
                    'image' => $path,
                    'is_published' => $request->boolean('is_published', true),
                ]);
            }
        } catch (\Throwable $exception) {
            foreach ($created as $record) {
                if ($record->image) {
                    Storage::disk('public')->delete($record->image);
                }
                $record->delete();
            }

            throw $exception;
        }

        return response()->json([
            'success' => true,
            'message' => count($created) . ' picture(s) uploaded successfully.',
            'pictures' => collect($created)->map->fresh(),
        ], 201);
    }

    /** Update one picture. A replacement image is optional. */
    public function update(Request $request, Gallery $gallery): JsonResponse
    {
        $validated = $request->validate([
            'category' => ['required', 'string', Rule::in(self::CATEGORIES)],
            'title' => ['nullable', 'string', 'max:150'],
            'event_date' => ['nullable', 'date'],
            'description' => ['nullable', 'string', 'max:5000'],
            'is_published' => ['sometimes', 'boolean'],
            'image' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:5120'],
        ]);

        if ($request->hasFile('image')) {
            $newPath = $request->file('image')->store('gallery', 'public');
            if ($gallery->image) {
                Storage::disk('public')->delete($gallery->image);
            }
            $validated['image'] = $newPath;
        }

        $validated['is_published'] = $request->boolean('is_published');
        $gallery->update($validated);

        return response()->json([
            'success' => true,
            'message' => 'Gallery picture updated successfully.',
            'picture' => $gallery->fresh(),
        ]);
    }

    /** Delete one picture and its stored file. */
    public function destroy(Gallery $gallery): JsonResponse
    {
        if ($gallery->image) {
            Storage::disk('public')->delete($gallery->image);
        }

        $gallery->delete();

        return response()->json([
            'success' => true,
            'message' => 'Gallery picture deleted successfully.',
        ]);
    }
}
