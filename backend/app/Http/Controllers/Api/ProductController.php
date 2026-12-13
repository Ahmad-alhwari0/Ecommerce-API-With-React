<?php
namespace App\Http\Controllers\Api;
use App\Models\Product;
use App\Http\Resources\ProductResource;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
class ProductController extends CrudController {
    protected string $model = Product::class;
    protected string $resource = ProductResource::class;
    protected array $with = ['category'];
    protected ?string $folder = 'products';
    protected function rules(Request $request, ?Model $record): array {
        $req = $record ? 'sometimes' : 'required';
        return ['category_id'=>"$req|exists:categories,id", 'name'=>"$req|string|max:255", 'description'=>'nullable|string', 'price'=>"$req|numeric|min:0", 'stock'=>"$req|integer|min:0", 'image'=>'nullable|image|mimes:jpg,jpeg,png,webp|max:2048'];
    }
    protected function blocked(Model $record): bool { return $record->items()->exists(); }
}
