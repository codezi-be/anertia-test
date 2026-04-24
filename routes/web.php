<?php

use App\Models\Post;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render("Home");
});

Route::get('/about', function () {
    return Inertia::render("About");
});

Route::get('/news', function () {
    $posts = Post::all();
    return Inertia::render("News", ["posts" => $posts]);
});

Route::get('/news/{post}', function (Post $post) {
    return Inertia::render("News/Show", ["post" => $post]);
});