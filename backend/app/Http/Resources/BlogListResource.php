<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;
use App\Models\Blog;
use YajTech\Crud\Helper\ResourceHelper;

class BlogListResource extends JsonResource
{
    public function toArray($request)
    {
        $model = new Blog();

        return ResourceHelper::makeResource($model, $this);
    }
}
