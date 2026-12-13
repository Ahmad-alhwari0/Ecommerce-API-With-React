<?php
namespace Database\Factories;
use Illuminate\Database\Eloquent\Factories\Factory;
class ProductFactory extends Factory {
    public function definition(): array { return ['category_id'=>\App\Models\Category::factory(), 'name'=>ucwords(fake()->words(2, true)), 'description'=>fake()->sentence(), 'price'=>fake()->randomFloat(2, 3, 200), 'stock'=>fake()->numberBetween(0, 80)]; }
}
