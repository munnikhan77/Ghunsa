<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Models\VoiceCategory;
use YajTech\Crud\Helper\ResourceHelper;

class VoiceCategoryListResource extends JsonResource
{
    public function toArray($request)
    {
        $model = new VoiceCategory();

        return ResourceHelper::makeResource($model, $this);
    }
}
