<?php

use App\Http\Controllers\InquiryController;
use App\Http\Controllers\PageController;
use Illuminate\Support\Facades\Route;

Route::get('/', [PageController::class, 'home'])->name('home');
Route::get('/abschleppdienst', [PageController::class, 'towing'])->name('towing');
Route::get('/autotransport', [PageController::class, 'transport'])->name('transport');
Route::get('/kontakt', [PageController::class, 'contact'])->name('contact');
Route::get('/impressum', [PageController::class, 'imprint'])->name('imprint');
Route::get('/datenschutz', [PageController::class, 'privacy'])->name('privacy');
Route::post('/anfrage', [InquiryController::class, 'store'])
    ->middleware('throttle:inquiries')
    ->name('inquiries.store');
