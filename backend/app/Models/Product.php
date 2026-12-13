<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;
class Product extends Model {
    use HasFactory;
    protected $fillable = ['category_id','name','description','price','stock','image'];
    public function category() { return $this->belongsTo(Category::class); }
    public function items() { return $this->hasMany(OrderItem::class); }
    public function orders() { return $this->belongsToMany(Order::class, 'order_items')->withPivot('quantity','price'); }
    protected static function booted(): void {
        static::deleted(fn ($m) => $m->image && Storage::disk("public")->delete($m->image));
    }
}
