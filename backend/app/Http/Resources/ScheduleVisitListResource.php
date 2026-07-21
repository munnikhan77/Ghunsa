<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Models\ScheduleVisit;
use YajTech\Crud\Helper\ResourceHelper;

class ScheduleVisitListResource extends JsonResource
{
    public function toArray($request)
    {
        $model = new ScheduleVisit();

        return ResourceHelper::makeResource($model, $this);
    }
}
