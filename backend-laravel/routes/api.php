<?php
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\FournisseurController;
use App\Http\Controllers\Api\ArticleController;
use App\Http\Controllers\Api\ClientController;
use App\Http\Controllers\Api\CommandeController;

Route::apiResource('fournisseurs', FournisseurController::class)->only(['index','store','update','destroy']);
Route::apiResource('articles', ArticleController::class)->only(['index','store','update','destroy']);
Route::apiResource('clients', ClientController::class)->only(['index','store','update','destroy']);
Route::apiResource('commandes', CommandeController::class)->only(['index','store','update','destroy']);