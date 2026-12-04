
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ExecutiveController;

// Public: Display fellowship executives
Route::get('/executives', [
    ExecutiveController::class,
    'publicIndex'
]);

// Protected administrator routes
Route::middleware(['auth:sanctum', 'admin'])
    ->prefix('admin')
    ->group(function () {

        Route::get('/executives', [
            ExecutiveController::class,
            'index'
        ]);

        Route::post('/executives', [
            ExecutiveController::class,
            'store'
        ]);

        Route::put('/executives/{executive}', [
            ExecutiveController::class,
            'update'
        ]);

        Route::delete('/executives/{executive}', [
            ExecutiveController::class,
            'destroy'
        ]);

    });
