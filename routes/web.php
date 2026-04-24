<?php

use App\Models\Post;
use Illuminate\Http\Request;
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

Route::get('/contact', function () {
    return Inertia::render("Contact");
});

Route::post('/contact', function (Request $request) {
    $request->validate([
        "name" => "required",
        "email" => "required|email",
        "message" => "required"
    ]);
    return redirect("/contact");
});

Route::post('/news', function (Request $request) {
    $validated = $request->validate([
        "name" => "required",
        "message" => "required"
    ]);
    $post = new Post();
    $post->name = $validated["name"];
    $post->content = $validated["message"];
    $post->save();
    return back();
});