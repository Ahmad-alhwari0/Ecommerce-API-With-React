<?php
namespace Database\Seeders;
use App\Models\{User, Category, Product, Order, OrderItem};
use Illuminate\Database\Seeder;
class DatabaseSeeder extends Seeder {
    public function run(): void {
        $users = User::factory(10)->create();
        $categories = Category::factory(5)->create();
        $products = Product::factory(30)->recycle($categories)->create();
        Order::factory(25)->recycle($users)->create()->each(function ($order) use ($products) {
            foreach ($products->random(rand(1, 4)) as $p) {
                OrderItem::factory()->create(['order_id'=>$order->id, 'product_id'=>$p->id, 'price'=>$p->price]);
            }
        });
    }
}
