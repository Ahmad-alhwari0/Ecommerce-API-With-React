<?php
namespace App\Http\Resources;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;
class OrderResource extends JsonResource {
    public function toArray(Request $request): array {
        return ['id'=>$this->id, 'user_id'=>$this->user_id, 'customer'=>$this->user->name, 'status'=>$this->status, 'total'=>$this->total,
            'items'=>OrderItemResource::collection($this->whenLoaded('items')), 'created_at'=>$this->created_at?->toDateString()];
    }
}
