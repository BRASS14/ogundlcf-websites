<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;

class Sermon extends Model
{
    protected $fillable = [
        'title',
        'description',
        'category',
        'media_type',
        'media_path',
        'youtube_url',
        'sermon_date',
        'is_published',
    ];

    protected function casts(): array
    {
        return [
            'sermon_date' => 'date',
            'is_published' => 'boolean',
        ];
    }

    protected $appends = ['media_url'];

    public function getMediaUrlAttribute(): ?string
    {
        return $this->media_path
            ? url(Storage::disk('public')->url($this->media_path))
            : null;
    }
}
