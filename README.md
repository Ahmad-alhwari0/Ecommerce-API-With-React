# Stockroom

## Backend (Laravel 11+)
1. Use the starter project, or `composer create-project laravel/laravel api`.
2. `php artisan install:api`
3. Copy `backend/` over the project (overwrite). If the project already has categories/products/orders/order_items
   migrations, remove them or merge in the `image` columns, so tables are not created twice.
4. In `bootstrap/app.php`, inside `withExceptions`, add:
   `$exceptions->shouldRenderJsonWhen(fn ($request) => $request->is('api/*'));`
5. In `.env` set `APP_URL=http://localhost:8000` (image URLs depend on it).
6. `php artisan migrate:fresh --seed && php artisan storage:link && php artisan serve`

## Frontend
`cd frontend && npm install && npm run dev`

## Connecting
- `src/services/api.js` has every endpoint.
- Replace the sample data and TODOs in `src/context/ShopContext.jsx` (and `Dashboard.jsx`).
- Lists are paginated: use `res.data.data`, and pass `{ per_page: 100 }` or add page buttons.
- Show Laravel's 422 `errors` and 409 `message` in the form.
