<?php

namespace App\Models;

use Plank\Mediable\Media as BaseMedia;
use Plank\Mediable\Mediable;

class Media extends BaseMedia
{
    use Mediable;

    protected $fillable = [
        'disk', 'filename', 'caption', 'created_by',
    ];

    public function creator()
    {
        return $this->belongsTo(User::class, 'created_by');
    }
}
