
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\SermonController;

// Public endpoint: visitors can view published sermons.
Route::get('/sermons', [SermonController::class, 'publicIndex']);

// Admin endpoints: only authenticated and approved admins can manage sermons.
Route::middleware(['auth:sanctum', 'admin'])->prefix('admin')->group(function () {
    Route::get('/sermons', [SermonController::class, 'index']);

    Route::post('/sermons', [SermonController::class, 'store']);

    // POST is used to support multipart file uploads when editing.
    Route::post('/sermons/{sermon}', [SermonController::class, 'update']);

    Route::delete('/sermons/{sermon}', [SermonController::class, 'destroy']);
});
