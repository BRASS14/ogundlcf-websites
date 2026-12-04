<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\LivestreamController;
use App\Http\Controllers\AdminLivestreamController;

// Public Livestream API
Route::get("/livestream", [LivestreamController::class, "index"]);

// Admin Livestream Management API
Route::middleware(["auth:sanctum", "admin"])
    ->prefix("admin")
    ->group(function () {
        Route::get("/livestream", [AdminLivestreamController::class, "index"]);
        Route::post("/livestream", [AdminLivestreamController::class, "store"]);
        Route::put("/livestream/{livestream}", [AdminLivestreamController::class, "update"]);
        Route::patch("/livestream/{livestream}", [AdminLivestreamController::class, "update"]);
        Route::delete("/livestream/{livestream}", [AdminLivestreamController::class, "destroy"]);
    });