<?php
namespace App\Models;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
class Commande extends Model {
    protected $fillable = ['numero', 'client_id', 'date', 'total'];
    protected $casts = ['date' => 'date:Y-m-d', 'total' => 'decimal:2'];
    public function client(): BelongsTo { return $this->belongsTo(Client::class); }
}