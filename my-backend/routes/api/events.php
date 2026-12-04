
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\EventController;
use App\Http\Controllers\AdminEventController;

/*
|--------------------------------------------------------------------------
| Public Event Routes
|--------------------------------------------------------------------------
*/

Route::get('/events', [EventController::class, 'index']);

/*
|--------------------------------------------------------------------------
| Admin Event Management Routes
|--------------------------------------------------------------------------
*/

Route::middleware(['auth:sanctum', 'admin'])
    ->prefix('admin')
    ->group(function () {

        Route::get('/events', [AdminEventController::class, 'index']);

        Route::post('/events', [AdminEventController::class, 'store']);

        Route::put('/events/{event}', [AdminEventController::class, 'update']);

        Route::delete('/events/{event}', [AdminEventController::class, 'destroy']);

    });
