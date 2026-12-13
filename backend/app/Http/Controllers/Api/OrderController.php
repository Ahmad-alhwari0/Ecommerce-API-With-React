<?php
namespace App\Http\Controllers\Api;
use App\Models\Order;
use App\Http\Resources\OrderResource;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
class OrderController extends CrudController {
    protected string $model = Order::class;
    protected string $resource = OrderResource::class;
    protected array $with = ['user','items.product'];
    protected function rules(Request $request, ?Model $record): array {
        $req = $record ? 'sometimes' : 'required';
        return ['user_id'=>"$req|exists:users,id", 'status'=>'sometimes|in:pending,paid,shipped,cancelled'];
    }

}
