<?php
namespace Database\Factories;
use Illuminate\Database\Eloquent\Factories\Factory;
class OrderFactory extends Factory {
    public function definition(): array { return ['user_id'=>\App\Models\User::factory(), 'status'=>fake()->randomElement(['pending','paid','shipped'])]; }
}
