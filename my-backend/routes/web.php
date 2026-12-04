
<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AdminAuthController;
use App\Http\Controllers\AdminVerificationController;

/*
|--------------------------------------------------------------------------
| Web Routes
|--------------------------------------------------------------------------
*/

// Laravel welcome page
Route::get('/', function () {
    return view('welcome');
});

/*
|--------------------------------------------------------------------------
| Administrator Authentication
|--------------------------------------------------------------------------
*/

// Administrator login
Route::post('/login', [AdminAuthController::class, 'login'])
    ->name('admin.login');

// Administrator logout
Route::post('/logout', [AdminAuthController::class, 'logout'])
    ->middleware('auth:web')
    ->name('admin.logout');

/*
|--------------------------------------------------------------------------
| Administrator Email Verification
|--------------------------------------------------------------------------
*/

// Verify administrator email using a signed URL
Route::get(
    '/admin/verify/{id}/{hash}',
    [AdminVerificationController::class, 'verify']
)
    ->middleware(['signed', 'throttle:6,1'])
    ->name('verification.verify');
