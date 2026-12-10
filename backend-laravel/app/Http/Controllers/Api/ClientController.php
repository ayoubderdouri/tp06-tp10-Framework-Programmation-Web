<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use App\Models\Client;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
class ClientController extends Controller {
    public function index() { return response()->json(Client::query()->latest()->get()); }
    public function store(Request $request) {
        $data=$request->validate(['nom'=>'required|string|max:255','ville'=>'required|string|max:255','email'=>'required|email|max:255|unique:clients,email']);
        return response()->json(Client::create($data),201);
    }
    public function update(Request $request, Client $client) {
        $data=$request->validate(['nom'=>'required|string|max:255','ville'=>'required|string|max:255','email'=>['required','email','max:255',Rule::unique('clients','email')->ignore($client->id)]]);
        $client->update($data); return response()->json($client);
    }
    public function destroy(Client $client) { $client->delete(); return response()->noContent(); }
}