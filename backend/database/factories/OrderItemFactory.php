<?php
namespace Database\Factories;
use Illuminate\Database\Eloquent\Factories\Factory;
class OrderItemFactory extends Factory {
    public function definition(): array { return ['order_id'=>\App\Models\Order::factory(), 'product_id'=>\App\Models\Product::factory(), 'quantity'=>fake()->numberBetween(1, 4), 'price'=>fake()->randomFloat(2, 3, 200)]; }
}
