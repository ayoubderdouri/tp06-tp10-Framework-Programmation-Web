<?php
namespace Database\Seeders;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Hash;
class DatabaseSeeder extends Seeder {
    public function run(): void {
        DB::table('fournisseurs')->insert([
            ['nom'=>'Copag','ville'=>'Taroudant','created_at'=>now(),'updated_at'=>now()],
            ['nom'=>'Central','ville'=>'Agadir','created_at'=>now(),'updated_at'=>now()],
        ]);
        DB::table('articles')->insert([
            ['designation'=>'Clavier','prix'=>120,'stock'=>25,'created_at'=>now(),'updated_at'=>now()],
            ['designation'=>'Souris','prix'=>80,'stock'=>40,'created_at'=>now(),'updated_at'=>now()],
        ]);
        $clientId = DB::table('clients')->insertGetId([
            'nom'=>'Amrani','ville'=>'Rabat','email'=>'amrani@example.test','created_at'=>now(),'updated_at'=>now()
        ]);
        DB::table('commandes')->insert([
            'numero'=>'CMD001','client_id'=>$clientId,'date'=>now()->toDateString(),'total'=>200,
            'created_at'=>now(),'updated_at'=>now()
        ]);
    }
}