<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

/** Shared CRUD logic. Each module only declares its model, resource and rules. */
abstract class CrudController extends Controller {
    protected string $model;
    protected string $resource;
    protected array $with = [];
    protected array $count = [];
    protected ?string $folder = null; // set for modules with images

    abstract protected function rules(Request $request, ?Model $record): array;

    protected function query() { return $this->model::with($this->with)->withCount($this->count); }
    protected function prepare(array $data, ?Model $record): array { return $data; }
    protected function blocked(Model $record): bool { return false; }

    public function index(Request $request) {
        $perPage = max(1, min($request->integer('per_page', 10), 100));
        return $this->resource::collection($this->query()->latest('id')->paginate($perPage));
    }
    public function show($id) { return new $this->resource($this->query()->findOrFail($id)); }
    public function store(Request $request) { return $this->save($request, new $this->model, null); }
    public function update(Request $request, $id) {
        $record = $this->model::findOrFail($id);
        return $this->save($request, $record, $record);
    }
    public function destroy($id) {
        $record = $this->model::findOrFail($id);
        if ($this->blocked($record)) {
            return response()->json(['message' => 'This record is used by existing orders.'], 409);
        }
        $record->delete();
        return response()->noContent();
    }
    private function save(Request $request, Model $record, ?Model $existing) {
        $data = $this->prepare($request->validate($this->rules($request, $existing)), $existing);
        unset($data['image']); // keeps the old image when none is uploaded
        $old = null;
        if ($this->folder && $request->hasFile('image')) {
            $old = $record->image;
            $data['image'] = $request->file('image')->store($this->folder, 'public');
        }
        $record->fill($data)->save();
        if ($old) Storage::disk('public')->delete($old);
        return new $this->resource($record->load($this->with)->loadCount($this->count));
    }
}
