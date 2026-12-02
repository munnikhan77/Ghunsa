<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Models\Gallery;
use YajTech\Crud\Helper\ResourceHelper;

class GalleryListResource extends JsonResource
{
    public function toArray($request)
    {
        $model = new Gallery();

        return ResourceHelper::makeResource($model, $this);
    }
}
