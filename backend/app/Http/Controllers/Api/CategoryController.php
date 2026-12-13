<?php
namespace App\Http\Controllers\Api;
use App\Models\Category;
use App\Http\Resources\CategoryResource;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
class CategoryController extends CrudController {
    protected string $model = Category::class;
    protected string $resource = CategoryResource::class;
    protected array $count = ['products'];
    protected ?string $folder = 'categories';
    protected function rules(Request $request, ?Model $record): array {
        $req = $record ? 'sometimes' : 'required';
        return ['name'=>[$req,'string','max:255',Rule::unique('categories')->ignore($record)], 'image'=>'nullable|image|mimes:jpg,jpeg,png,webp|max:2048'];
    }
    protected function blocked(Model $record): bool { return $record->products()->whereHas('items')->exists(); }
    public function destroy($id) {
        $category = Category::findOrFail($id);
        if ($this->blocked($category)) return response()->json(['message'=>'Category has ordered products.'], 409);
        $category->products->each->delete(); // removes product images too
        $category->delete();
        return response()->noContent();
    }
}
