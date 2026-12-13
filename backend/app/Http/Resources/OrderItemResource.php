<?php
namespace App\Http\Resources;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;
class OrderItemResource extends JsonResource {
    public function toArray(Request $request): array {
        return ['id'=>$this->id, 'order_id'=>$this->order_id, 'product_id'=>$this->product_id, 'product'=>$this->product->name,
            'price'=>(float)$this->price, 'quantity'=>$this->quantity, 'subtotal'=>round($this->price * $this->quantity, 2)];
    }
}
