<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use App\Http\Resources\OrderResource;
use App\Models\{User, Category, Product, Order, OrderItem};
use Illuminate\Support\Facades\DB;
class DashboardController extends Controller {
    public function __invoke() {
        return response()->json(['data' => [
            'users' => User::count(),
            'categories' => Category::count(),
            'products' => Product::count(),
            'orders' => Order::count(),
            'revenue' => round((float) OrderItem::whereHas('order', fn ($q) => $q->where('status', '!=', 'cancelled'))
                ->sum(DB::raw('price * quantity')), 2),
            'latest_orders' => OrderResource::collection(Order::with('user', 'items.product')->latest()->latest('id')->take(5)->get()),
        ]]);
    }
}
