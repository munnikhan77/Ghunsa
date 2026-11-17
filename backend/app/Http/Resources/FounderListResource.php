<?php

namespace App\Http\Resources;

use App\Models\Founder;
use Illuminate\Http\Resources\Json\JsonResource;
use YajTech\Crud\Helper\ResourceHelper;

class FounderListResource extends JsonResource
{
    public function toArray($request)
    {
        $model = new Founder();

        return ResourceHelper::makeResource($model, $this);
    }
}
