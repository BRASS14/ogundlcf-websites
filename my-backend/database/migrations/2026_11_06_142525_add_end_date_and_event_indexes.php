<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::table('events', function (Blueprint $table) {
            $table->string('title');
            $table->date('event_date');
            $table->date('end_date')->nullable();
            $table->string('location');
            $table->longText('description');
            $table->string('flyer')->nullable();
            $table->enum('status', ['upcoming', 'past'])->default('upcoming');
            $table->boolean('is_published')->default(false);

            $table->index(
                ['is_published', 'status', 'event_date'],
                'events_public_status_date_index'
            );
        });
    }

    public function down(): void
    {
        Schema::table('events', function (Blueprint $table) {
            $table->dropIndex('events_public_status_date_index');

            $table->dropColumn([
                'title',
                'event_date',
                'end_date',
                'location',
                'description',
                'flyer',
                'status',
                'is_published',
            ]);
        });
    }
};