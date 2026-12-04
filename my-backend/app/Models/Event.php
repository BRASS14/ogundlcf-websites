<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Event extends Model
{
    protected $fillable = [
        'title',
        'event_date',
        'end_date',
        'location',
        'description',
        'flyer',
        'status',
        'is_published',
    ];

    protected function casts(): array
    {
        return [
            'event_date' => 'date:Y-m-d',
            'end_date' => 'date:Y-m-d',
            'is_published' => 'boolean',
        ];
    }

    protected $appends = ['flyer_url'];

    /**
     * Get the public URL of the event flyer.
     */
    public function getFlyerUrlAttribute(): ?string
    {
        if (!$this->flyer) {
            return null;
        }

        return url(Storage::disk('public')->url($this->flyer));
    }
}