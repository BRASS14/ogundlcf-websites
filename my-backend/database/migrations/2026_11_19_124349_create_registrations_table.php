<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('registrations', function (Blueprint $table) {
            $table->id();
            $table->string('registration_reference', 20)->unique();
            $table->string('name', 150);
            $table->date('date_of_birth');
            $table->string('email', 190)->unique();
            $table->string('phone_number', 30);
            $table->string('gender', 20);
            $table->string('denomination', 150);
            $table->string('batch', 30);
            $table->unsignedSmallInteger('year');
            $table->string('stream', 30);
            $table->string('ppa', 190);
            $table->string('local_government_deployed_to', 150);
            $table->string('state_of_origin', 100);
            $table->string('course_of_study', 150);
            $table->text('residential_address');
            $table->text('additional_information')->nullable();
            $table->timestamps();

            $table->index(['year', 'batch', 'stream']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('registrations');
    }
};
