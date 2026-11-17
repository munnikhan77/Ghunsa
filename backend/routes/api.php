<?php

use App\Http\Controllers\AuthController;
use App\Http\Controllers\BlogCategoryController;
use App\Http\Controllers\BlogController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\EventsController;
use App\Http\Controllers\FounderController;
use App\Http\Controllers\GalleryController;
use App\Http\Controllers\InquiryController;
use App\Http\Controllers\MediaController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\ScheduleVisitController;
use App\Http\Controllers\SettingController;
use App\Http\Controllers\VoiceCategoryController;
use App\Http\Controllers\VoiceController;
use App\Http\Controllers\VisitorController;
use Illuminate\Support\Facades\Route;
use YajTech\Crud\Helper\CrudRoute;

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

Route::prefix('admin')->middleware('auth:sanctum')->group(function () {
    CrudRoute::generateRoutes('blogs', BlogController::class);
    CrudRoute::generateRoutes('projects', ProjectController::class);
    CrudRoute::generateRoutes('blog-categories', BlogCategoryController::class);
    CrudRoute::generateRoutes('inquiries', InquiryController::class);
    CrudRoute::generateRoutes('events', EventsController::class);
    CrudRoute::generateRoutes('galleries', GalleryController::class);
    CrudRoute::generateRoutes('voices', VoiceController::class);
    CrudRoute::generateRoutes('voice-categories', VoiceCategoryController::class);
    CrudRoute::generateRoutes('founders', FounderController::class);
    CrudRoute::generateRoutes('schedule-visits', ScheduleVisitController::class);
    Route::get('settings/group/{group}', [SettingController::class, 'group']);
    Route::post('settings/bulk-update', [SettingController::class, 'bulkUpdate']);
    CrudRoute::generateRoutes('settings', SettingController::class);
    Route::get('visitors', [VisitorController::class, 'index']);

});

Route::middleware('auth:sanctum')->group(function () {
    Route::get('master/medias', [MediaController::class, 'index']);
    Route::post('master/medias/upload', [MediaController::class, 'upload']);
    Route::post('master/medias/{media}', [MediaController::class, 'update']);
    Route::post('master/media/delete/{media}', [MediaController::class, 'destroy']);
});

Route::prefix('site')->group(function () {
    Route::get('blogs', [BlogController::class, 'siteList']);
    Route::get('blogs/{id}', [BlogController::class, 'siteDetail']);
    Route::get('blog-categories', [BlogCategoryController::class, 'siteList']);
    Route::get('events',[EventsController::class,'siteList']);
    Route::get('events/{id}',[EventsController::class,'siteDetail']);
    Route::get('galleries', [GalleryController::class, 'siteList']);
    Route::get('galleries/{id}', [GalleryController::class, 'siteDetail']);
    Route::get('projects', [ProjectController::class, 'siteList']);
    Route::get('projects/{id}', [ProjectController::class, 'siteDetail']);
    // `voices/sections` must be declared before any `voices/{id}` route would be.
    Route::get('voices/sections', [VoiceController::class, 'siteSections']);
    Route::get('voices', [VoiceController::class, 'siteList']);
    Route::get('voice-categories', [VoiceCategoryController::class, 'siteList']);
    Route::get('founders', [FounderController::class, 'siteList']);
    Route::get('settings/{group}', [SettingController::class, 'siteGroup']);

    Route::post('inquiries', [InquiryController::class, 'store']);
    Route::post('schedule-visits', [ScheduleVisitController::class, 'store']);
    Route::post('visitors', [VisitorController::class, 'store']);

});