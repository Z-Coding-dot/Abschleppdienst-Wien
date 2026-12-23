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
Route::get('/sitemap.xml', function () {
    return response()->view('sitemap', [
        'pages' => ['home', 'towing', 'transport', 'contact', 'imprint', 'privacy'],
    ])->header('Content-Type', 'application/xml; charset=UTF-8');
});
Route::post('/anfrage', [InquiryController::class, 'store'])
    ->middleware('throttle:inquiries')
    ->name('inquiries.store');
