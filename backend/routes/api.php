<?php

use App\Http\Controllers\AuthController;
use Illuminate\Support\Facades\Route;

Route::prefix('auth')->group(function () {
    Route::post('login', [AuthController::class, 'login']);
    Route::post('forgot-password', [AuthController::class, 'forgotPassword']);
    Route::post('verify/forgot-password', [AuthController::class, 'verifyForgotPassword']);

    Route::middleware('auth:sanctum')->group(function () {
        Route::get('profile', [AuthController::class, 'profile']);
        Route::post('logout', [AuthController::class, 'logout']);
        Route::post('update/profile', [AuthController::class, 'updateProfile']);
        Route::get('permissions', [AuthController::class, 'permissions']);
        Route::post('change-password', [AuthController::class, 'changePassword']);
    });
});

