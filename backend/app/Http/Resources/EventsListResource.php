<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Models\Events;
use YajTech\Crud\Helper\ResourceHelper;

class EventsListResource extends JsonResource
{
    public function toArray($request)
    {
        $model = new Events();

        return ResourceHelper::makeResource($model, $this);
    }
}
