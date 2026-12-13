<?php
use App\Http\Controllers\Api\{UserController, CategoryController, ProductController, OrderController, OrderItemController, DashboardController};
use Illuminate\Support\Facades\Route;

Route::get('dashboard', DashboardController::class);
Route::apiResources([
    'users' => UserController::class,
    'categories' => CategoryController::class,
    'products' => ProductController::class,
    'orders' => OrderController::class,
    'order-items' => OrderItemController::class,
]);
