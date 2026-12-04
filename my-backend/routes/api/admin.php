<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdminRegistrationController;
use App\Http\Controllers\AdminManagementController;

Route::middleware(['auth:sanctum', 'admin:super_admin'])
    ->prefix('admin')
    ->group(function () {

        Route::post(
            '/register',
            [AdminRegistrationController::class, 'store']
        )->middleware('throttle:5,60');

        Route::get(
            '/administrators',
            [AdminManagementController::class, 'index']
        );

        Route::delete(
            '/administrators/{id}',
            [AdminManagementController::class, 'destroy']
        );

    });