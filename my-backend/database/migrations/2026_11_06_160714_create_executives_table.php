
<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('executives', function (Blueprint $table) {
            $table->id();

            $table->unsignedSmallInteger('year')->index();

            $table->string('name');

            $table->string('position');

            $table->string('photo')->nullable();

            $table->unsignedInteger('sort_order')->default(0);

            $table->timestamps();

            $table->index(['year', 'sort_order']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('executives');
    }
};
