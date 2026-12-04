<?php

use App\Http\Controllers\GalleryController;
use Illuminate\Support\Facades\Route;

// Public: published pictures only.
Route::get('/gallery', [GalleryController::class, 'publicIndex']);

// Admin: requires an authenticated, approved administrator.
Route::middleware(['auth:sanctum', 'admin'])
    ->prefix('admin')
    ->group(function () {
        Route::get('/gallery', [GalleryController::class, 'index']);
        Route::post('/gallery', [GalleryController::class, 'store']);
        Route::post('/gallery/{gallery}', [GalleryController::class, 'update']);
        Route::delete('/gallery/{gallery}', [GalleryController::class, 'destroy']);
    });
