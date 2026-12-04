<?php

use App\Http\Controllers\RegistrationController;
use Illuminate\Support\Facades\Route;

// Public: anyone can submit a registration.
Route::post('/registrations', [RegistrationController::class, 'store']);

// Admin: protect registration records using the existing admin middleware.
Route::middleware(['auth:sanctum', 'admin'])
    ->prefix('admin')
    ->group(function () {
        Route::get('/registrations', [RegistrationController::class, 'index']);
        Route::get('/registrations/{registration}', [RegistrationController::class, 'show']);
        Route::delete('/registrations/{registration}', [RegistrationController::class, 'destroy']);
    });
