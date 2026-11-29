<?php

use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Web Routes for Royal Flavor by AFA
|--------------------------------------------------------------------------
*/

Route::get('/{any?}', function () {
    return file_exists(public_path('index.html'))
        ? file_get_contents(public_path('index.html'))
        : view('welcome');
})->where('any', '.*');
