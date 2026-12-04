<?php

namespace App\Http\Controllers;

use App\Models\Livestream;
use Illuminate\Http\JsonResponse;

class LivestreamController extends Controller
{
    public function index(): JsonResponse
    {
        $livestreams = Livestream::query()
            ->where("is_active", true)
            ->latest()
            ->get();

        return response()->json([
            "success" => true,
            "livestream" => $livestreams->first(),
            "livestreams" => $livestreams,
        ]);
    }
}