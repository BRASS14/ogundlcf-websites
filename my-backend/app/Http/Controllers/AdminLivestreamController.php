<?php

namespace App\Http\Controllers;

use App\Models\Livestream;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class AdminLivestreamController extends Controller
{
    public function index(): JsonResponse
    {
        $livestreams = Livestream::query()->latest()->get();

        return response()->json([
            "success" => true,
            "livestream" => $livestreams->first(),
            "livestreams" => $livestreams,
        ]);
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            "title" => ["required", "string", "max:255"],
            "description" => ["nullable", "string"],
            "video_url" => ["required", "url", "max:2048"],
            "is_active" => ["required", "boolean"],
        ]);

        $livestream = Livestream::create($validated);

        return response()->json([
            "success" => true,
            "message" => "Livestream uploaded successfully.",
            "livestream" => $livestream,
        ], 201);
    }

    public function update(Request $request, Livestream $livestream): JsonResponse
    {
        $validated = $request->validate([
            "title" => ["required", "string", "max:255"],
            "description" => ["nullable", "string"],
            "video_url" => ["required", "url", "max:2048"],
            "is_active" => ["required", "boolean"],
        ]);

        $livestream->update($validated);

        return response()->json([
            "success" => true,
            "message" => "Livestream updated successfully.",
            "livestream" => $livestream->fresh(),
        ]);
    }

    public function destroy(Livestream $livestream): JsonResponse
    {
        $livestream->delete();

        return response()->json([
            "success" => true,
            "message" => "Livestream deleted successfully.",
        ]);
    }
}