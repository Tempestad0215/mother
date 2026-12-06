<?php

namespace App\Http\Controllers;

use App\Enums\ToastMessageEnum;
use App\Http\Requests\WarehouseRequest;
use App\Http\Resources\WarehouseProductResource;
use App\Models\Product;
use App\Models\Warehouse;
use Illuminate\Contracts\Validation\Rule;
use Illuminate\Foundation\Auth\Access\AuthorizesRequests;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Routing\Controllers\HasMiddleware;
use Illuminate\Routing\Controllers\Middleware;
use Inertia\Inertia;
use Inertia\Response;
use function App\Helpers\flashToast;

class WarehouseController extends Controller implements HasMiddleware
{
    use AuthorizesRequests;


    /**
     * Para los middleware del controllador
     * @return array
     */
    public static function middleware()
    {
        return [
            new Middleware('auth:sanctum'),
            new Middleware('role:Super Admin|Supervisor',),
        ];
    }


    /**
     * @return Response
     */
    public function index()
    {

        //Devolver la vista con los datos
        return Inertia::render('Setting/WH/Register',[
            'warehouses' => Warehouse::all()
        ]);
    }


    /**
     * @param Request $request
     * @return RedirectResponse
     */
    public function store(Request $request)
    {
        //Validar los datos
        $validated = $request->validate([
            'prefix' => ['required','string','min:3','max:5', 'unique:warehouses,prefix'],
            'name' => ['required', 'string', 'max:75','unique:warehouses,name'],
            'description' => ['nullable', 'string', 'max:200'],
            'location' => ['nullable', 'string', 'max:200']
        ]);

        // Craer los datos
        Warehouse::create($validated);

        // Devolver
        return flashToast(ToastMessageEnum::CREATED);

    }

    public function show(Warehouse $warehouse)
    {
        $this->authorize('view', $warehouse);

        return $warehouse;
    }



    /**
     * Actualizar los datos
     */
    public function update(WarehouseRequest $request, Warehouse $warehouse)
    {
        //Validar los datos
        $request->validate([
            'name' => ['required', 'string', 'max:75'],
            'description' => ['required', 'string', 'max:200'],
            'location' => ['nullable', 'string', 'max:200'],
        ]);

        // Actualizar los datos
        $warehouse->update($request->toArray());

        //Devolver la vista
        return flashToast(ToastMessageEnum::UPDATED);
    }



    public function warehouseProduct(Product $product)
    {
        $product->load('warehouses');

        return new WarehouseProductResource($product->warehouses);
    }


    /**
     * @param Warehouse $warehouse
     * @return RedirectResponse
     */
    public function destroy(Warehouse $warehouse)
    {

        // Eliminar
        $warehouse->delete();

        // DEvolver hacia atras
        return flashToast(ToastMessageEnum::DELETED);
    }
}
