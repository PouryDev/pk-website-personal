<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\BlogPostController;
use App\Http\Controllers\Api\ContactInfoController;
use App\Http\Controllers\Api\ProjectController;
use App\Http\Controllers\Api\PublicController;
use App\Http\Controllers\Api\SkillController;
use App\Http\Controllers\Api\WorkExperienceController;
use Illuminate\Support\Facades\Route;

// Public routes
Route::get('/public', [PublicController::class, 'index']);

Route::get('/work-experiences', [WorkExperienceController::class, 'index']);
Route::get('/projects', [ProjectController::class, 'index']);
Route::get('/skills', [SkillController::class, 'index']);
Route::get('/contact-info', [ContactInfoController::class, 'show']);
Route::get('/blog-posts', [BlogPostController::class, 'index']);
Route::get('/blog-posts/{slug}', [BlogPostController::class, 'showBySlug']);

// Authentication routes
Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');
Route::get('/user', [AuthController::class, 'user'])->middleware('auth:sanctum');

// Protected admin routes
Route::middleware('auth:sanctum')->group(function () {
    // Work Experiences
    Route::apiResource('admin/work-experiences', WorkExperienceController::class)->except(['index', 'show']);
    Route::get('/admin/work-experiences', [WorkExperienceController::class, 'adminIndex']);
    Route::get('/admin/work-experiences/{id}', [WorkExperienceController::class, 'show']);

    // Projects
    Route::apiResource('admin/projects', ProjectController::class)->except(['index', 'show']);
    Route::get('/admin/projects', [ProjectController::class, 'adminIndex']);
    Route::get('/admin/projects/{id}', [ProjectController::class, 'show']);

    // Skills
    Route::apiResource('admin/skills', SkillController::class)->except(['index', 'show']);
    Route::get('/admin/skills', [SkillController::class, 'adminIndex']);
    Route::get('/admin/skills/{id}', [SkillController::class, 'show']);

    // Blog Posts
    Route::apiResource('admin/blog-posts', BlogPostController::class)->except(['index', 'show']);
    Route::get('/admin/blog-posts', [BlogPostController::class, 'adminIndex']);
    Route::get('/admin/blog-posts/{id}', [BlogPostController::class, 'show']);
    Route::post('/admin/blog-posts/{id}/publish', [BlogPostController::class, 'publish']);
    Route::post('/admin/blog-posts/{id}/unpublish', [BlogPostController::class, 'unpublish']);

    // Contact Info
    Route::put('/admin/contact-info', [ContactInfoController::class, 'update']);
    Route::get('/admin/contact-info', [ContactInfoController::class, 'show']);
});

