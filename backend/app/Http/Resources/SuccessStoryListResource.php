<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Models\SuccessStory;
use YajTech\Crud\Helper\ResourceHelper;

class SuccessStoryListResource extends JsonResource
{
    public function toArray($request)
    {
        $model = new SuccessStory();

        return ResourceHelper::makeResource($model, $this);
    }
}
