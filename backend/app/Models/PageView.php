<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class PageView extends Model
{
    protected $fillable = [
        'visitor_hash',
        'path',
        'title',
        'referrer',
    ];
}
