<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;
class Order extends Model {
    use HasFactory;
    protected $fillable = ['user_id','status'];
    public function user() { return $this->belongsTo(User::class); }
    public function items() { return $this->hasMany(OrderItem::class); }
    public function products() { return $this->belongsToMany(Product::class, 'order_items')->withPivot('quantity','price'); }
    public function getTotalAttribute(): float { return round($this->items->sum(fn ($i) => $i->price * $i->quantity), 2); }
}
