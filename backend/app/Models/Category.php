<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Support\Facades\Storage;
class Category extends Model {
    use HasFactory;
    protected $fillable = ['name','image'];
    public function products() { return $this->hasMany(Product::class); }
    protected static function booted(): void {
        static::deleted(fn ($m) => $m->image && Storage::disk("public")->delete($m->image));
    }
}
