<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Testimony extends Model
{
    protected $fillable = [
        'full_name',
        'description',
        'event_place',
        'picture',
        'is_published'
    ];

    protected $appends = ['picture_url'];

    protected function casts(): array
    {
        return [
            'is_published' => 'boolean'
        ];
    }

    public function getPictureUrlAttribute(): ?string
    {
        return $this->picture
            ? url(Storage::disk('public')->url($this->picture))
            : null;
    }
}