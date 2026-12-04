
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\TestimonyController;

// Public testimonies
Route::get('/testimonies', [TestimonyController::class, 'publicIndex']);

// Admin testimony management
Route::middleware(['auth:sanctum', 'admin'])
    ->prefix('admin')
    ->group(function () {
        Route::get('/testimonies', [TestimonyController::class, 'index']);
        Route::post('/testimonies', [TestimonyController::class, 'store']);
        Route::put('/testimonies/{testimony}', [TestimonyController::class, 'update']);
        Route::delete('/testimonies/{testimony}', [TestimonyController::class, 'destroy']);
    });
