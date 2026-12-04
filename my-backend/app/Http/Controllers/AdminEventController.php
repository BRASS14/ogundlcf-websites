<?php

namespace App\Http\Controllers;

use App\Models\Event;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Illuminate\Validation\Rule;

class AdminEventController extends Controller
{
    /**
     * Get all events for the admin dashboard.
     */
    public function index()
    {
        $events = Event::latest()->paginate(12);

        return response()->json([
            'success' => true,
            'events' => $events,
        ]);
    }

    /**
     * Create a new event.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'event_date' => ['required', 'date'],
            'end_date' => [
                'nullable',
                'date',
                'after_or_equal:event_date',
            ],
            'location' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'status' => [
                'required',
                Rule::in(['upcoming', 'past']),
            ],
            'is_published' => ['required', 'boolean'],
            'flyer' => [
                'required',
                'image',
                'mimes:jpg,jpeg,png,webp',
                'max:5120',
            ],
        ]);

        $validated['flyer'] = $request
            ->file('flyer')
            ->store('events', 'public');

        $event = Event::create($validated);

        return response()->json([
            'success' => true,
            'message' => 'Event created successfully.',
            'event' => $event->fresh(),
        ], 201);
    }

    /**
     * Update an existing event.
     */
    public function update(Request $request, Event $event)
    {
        $validated = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'event_date' => ['required', 'date'],
            'end_date' => [
                'nullable',
                'date',
                'after_or_equal:event_date',
            ],
            'location' => ['required', 'string', 'max:255'],
            'description' => ['required', 'string'],
            'status' => [
                'required',
                Rule::in(['upcoming', 'past']),
            ],
            'is_published' => ['required', 'boolean'],
            'flyer' => [
                'nullable',
                'image',
                'mimes:jpg,jpeg,png,webp',
                'max:5120',
            ],
        ]);

        $oldFlyer = $event->flyer;
        $newFlyer = null;

        if ($request->hasFile('flyer')) {
            $newFlyer = $request
                ->file('flyer')
                ->store('events', 'public');

            $validated['flyer'] = $newFlyer;
        }

        $event->update($validated);

        // Delete the previous flyer after a successful update.
        if ($newFlyer && $oldFlyer) {
            Storage::disk('public')->delete($oldFlyer);
        }

        return response()->json([
            'success' => true,
            'message' => 'Event updated successfully.',
            'event' => $event->fresh(),
        ]);
    }

    /**
     * Delete an event.
     */
    public function destroy(Event $event)
    {
        $flyer = $event->flyer;

        $event->delete();

        if ($flyer) {
            Storage::disk('public')->delete($flyer);
        }

        return response()->json([
            'success' => true,
            'message' => 'Event deleted successfully.',
        ]);
    }
}
