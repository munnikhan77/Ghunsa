<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Models\Project;
use YajTech\Crud\Helper\ResourceHelper;

class ProjectListResource extends JsonResource
{
    public function toArray($request)
    {
        $model = new Project();

        return ResourceHelper::makeResource($model, $this);
    }
}
