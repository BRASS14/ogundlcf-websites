<?php

namespace App\Http\Controllers;

use App\Models\Event;
use Illuminate\Http\JsonResponse;

class EventController extends Controller
{
    /**
     * Get all published events for the public website.
     */
    public function index(): JsonResponse
    {
        $events = Event::query()
            ->where('is_published', true)
            ->orderByRaw("
                CASE
                    WHEN status = 'upcoming' THEN 1
                    WHEN status = 'past' THEN 2
                    ELSE 3
                END
            ")
            ->orderBy('event_date', 'asc')
            ->get();

        return response()->json([
            'success' => true,
            'events' => $events,
        ]);
    }
}
