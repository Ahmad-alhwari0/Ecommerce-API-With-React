<?php
namespace App\Http\Controllers\Api;
use App\Models\OrderItem;
use App\Http\Resources\OrderItemResource;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
class OrderItemController extends CrudController {
    protected string $model = OrderItem::class;
    protected string $resource = OrderItemResource::class;
    protected array $with = ['product'];
    protected function rules(Request $request, ?Model $record): array {
        $req = $record ? 'sometimes' : 'required';
        return ['order_id'=>"$req|exists:orders,id", 'product_id'=>"$req|exists:products,id", 'quantity'=>"$req|integer|min:1", 'price'=>'sometimes|numeric|min:0'];
    }
    protected function prepare(array $data, ?Model $record): array {
        // snapshot the product price unless one was sent
        if (isset($data['product_id']) && !isset($data['price']) && $record?->product_id != $data['product_id']) {
            $data['price'] = \App\Models\Product::find($data['product_id'])->price;
        }
        return $data;
    }
}
