<?php

namespace App\Http\Controllers;

use App\Models\Sermon;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;

class SermonController extends Controller
{
    // Display published sermons on the public website.
    public function publicIndex()
    {
        $sermons = Sermon::where('is_published', true)
            ->latest()
            ->get();

        return response()->json([
            'success' => true,
            'sermons' => $sermons,
        ]);
    }

    // Display all sermons for administrators.
    public function index()
    {
        return response()->json([
            'success' => true,
            'sermons' => Sermon::latest()->get(),
        ]);
    }

    // Add a new sermon.
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:150',
            'description' => 'nullable|string',
            'category' => 'required|string|max:80',
            'media_type' => [
                'nullable',
                Rule::in(['video', 'audio']),
            ],
            'media' => [
                'nullable',
                'file',
                'mimes:mp4,webm,mp3,wav,m4a',
                'max:102400',
            ],
            'youtube_url' => 'nullable|url|max:255',
            'sermon_date' => 'nullable|date',
            'is_published' => 'sometimes|boolean',
        ]);

        if (
            !$request->hasFile('media') &&
            empty($validated['youtube_url'])
        ) {
            return response()->json([
                'success' => false,
                'message' => 'Please upload a sermon file or provide a YouTube link.',
            ], 422);
        }

        if ($request->hasFile('media')) {
            if (empty($validated['media_type'])) {
                return response()->json([
                    'success' => false,
                    'message' => 'Please select whether the uploaded file is audio or video.',
                ], 422);
            }

            $path = $request->file('media')->store(
                'sermons',
                'public'
            );

            $validated['media_path'] = $path;
        }

        unset($validated['media']);

        $sermon = Sermon::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Sermon added successfully.',
            'sermon' => $sermon,
        ], 201);
    }

    // Update an existing sermon.
    public function update(Request $request, Sermon $sermon)
    {
        $validated = $request->validate([
            'title' => 'sometimes|required|string|max:150',
            'description' => 'nullable|string',
            'category' => 'sometimes|required|string|max:80',
            'media_type' => [
                'nullable',
                Rule::in(['video', 'audio']),
            ],
            'media' => [
                'nullable',
                'file',
                'mimes:mp4,webm,mp3,wav,m4a',
                'max:102400',
            ],
            'youtube_url' => 'nullable|url|max:255',
            'sermon_date' => 'nullable|date',
            'is_published' => 'sometimes|boolean',
        ]);

        $oldMedia = $sermon->media_path;

        if ($request->hasFile('media')) {
            if (empty($validated['media_type'])) {
                return response()->json([
                    'success' => false,
                    'message' => 'Please select whether the uploaded file is audio or video.',
                ], 422);
            }

            $validated['media_path'] = $request->file('media')
                ->store('sermons', 'public');
        }

        unset($validated['media']);

        $sermon->update($validated);

        if (
            $request->hasFile('media') &&
            $oldMedia
        ) {
            Storage::disk('public')->delete($oldMedia);
        }

        return response()->json([
            'success' => true,
            'message' => 'Sermon updated successfully.',
            'sermon' => $sermon->fresh(),
        ]);
    }

    // Delete a sermon and its uploaded media.
    public function destroy(Sermon $sermon)
    {
        if ($sermon->media_path) {
            Storage::disk('public')->delete(
                $sermon->media_path
            );
        }

        $sermon->delete();

        return response()->json([
            'success' => true,
            'message' => 'Sermon deleted successfully.',
        ]);
    }
}
