<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Models\BlogCategory;
use YajTech\Crud\Helper\ResourceHelper;

class BlogCategoryListResource extends JsonResource
{
    public function toArray($request)
    {
        $model = new BlogCategory();

        return ResourceHelper::makeResource($model, $this);
    }
}
