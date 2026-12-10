<?php
namespace App\Http\Controllers\Api;
use App\Http\Controllers\Controller;
use App\Models\Commande;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
class CommandeController extends Controller {
    public function index() { return response()->json(Commande::with('client:id,nom')->latest()->get()); }
    public function store(Request $request) {
        $data=$request->validate(['numero'=>'required|string|max:255|unique:commandes,numero','client_id'=>'required|integer|exists:clients,id','date'=>'required|date','total'=>'required|numeric|min:0']);
        return response()->json(Commande::create($data)->load('client:id,nom'),201);
    }
    public function update(Request $request, Commande $commande) {
        $data=$request->validate(['numero'=>['required','string','max:255',Rule::unique('commandes','numero')->ignore($commande->id)],'client_id'=>'required|integer|exists:clients,id','date'=>'required|date','total'=>'required|numeric|min:0']);
        $commande->update($data); return response()->json($commande->load('client:id,nom'));
    }
    public function destroy(Commande $commande) { $commande->delete(); return response()->noContent(); }
}