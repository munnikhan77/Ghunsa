<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Models\Voice;
use YajTech\Crud\Helper\ResourceHelper;

class VoiceListResource extends JsonResource
{
    public function toArray($request)
    {
        $model = new Voice();

        return ResourceHelper::makeResource($model, $this);
    }
}
