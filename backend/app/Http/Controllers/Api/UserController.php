<?php
namespace App\Http\Controllers\Api;
use App\Models\User;
use App\Http\Resources\UserResource;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
class UserController extends CrudController {
    protected string $model = User::class;
    protected string $resource = UserResource::class;
    protected array $count = ['orders'];
    protected function rules(Request $request, ?Model $record): array {
        $req = $record ? 'sometimes' : 'required';
        return ['name'=>"$req|string|max:255", 'email'=>[$req,'email',Rule::unique('users')->ignore($record)], 'password'=>"$req|string|min:8"];
    }

}
