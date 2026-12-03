<?php

use App\Http\Controllers\UserController;
use App\Models\User;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function() {
    //this should redirect to the login page if unauthenticated
    if(auth('web')->user())
        return Inertia::render('welcome', ['users' => User::all()]);
    return Inertia::render('Auth/Login');
})->name('home');

Route::post('/login', [App\Http\Controllers\AuthController::class, 'login'])->name('login');
Route::post('/logout', [App\Http\Controllers\AuthController::class, 'logout'])->middleware('auth')->name('logout');

Route::post('/users', [UserController::class, 'store'])->name('users.store');
Route::delete('/users/{user}', [UserController::class, 'destroy'])->name('users.destroy');


Route::get('/essay', function() {
    return Inertia::render('Essay/Index', [
        'essays' => \App\Models\Essay::all(),
    ]);
})->middleware('auth')->name('essay.index');

Route::get('/opinion', function() {
    return Inertia::render('Opinion/Index', [
        'opinions' => \App\Models\Opinion::all(),
    ])->with('user');
})->middleware('auth')->name('opinion.index');