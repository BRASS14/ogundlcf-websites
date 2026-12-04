<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Authenticated Administrator Routes
|--------------------------------------------------------------------------
*/

Route::middleware(['auth:sanctum', 'admin'])
    ->get('/user', function (Request $request) {
        return $request->user();
    });

/*
|--------------------------------------------------------------------------
| Load Other API Route Files
|--------------------------------------------------------------------------
*/

require __DIR__.'/api/events.php';
require __DIR__.'/api/admin.php';
require __DIR__.'/api/executives.php';
require __DIR__.'/api/testimonies.php';
require __DIR__.'/api/registrations.php';
require __DIR__.'/api/gallery.php';
require __DIR__.'/api/sermons.php';
require __DIR__.'/api/livestream.php';
