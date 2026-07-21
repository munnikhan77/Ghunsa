<?php

namespace App\Http\Resources;

use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\Resources\Json\JsonResource;

class BlogDetailResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            ...parent::toArray($request),
            'edit_button' => true,
            'delete_button' => true,
            'categories' => BlogCategoryListResource::collection($this->categories),
            // 'upload' => new MediaResource($this->firstMedia('upload_centralblog')),
            'created_at' => Carbon::parse($this->created_at)->toFormattedDayDateString(),
            // 'created_by' => UserSimpleResource::make(User::find($this->created_by)),
            'updated_at' => Carbon::parse($this->updated_at)->toFormattedDayDateString(),
            // 'updated_by' => UserSimpleResource::make(User::find($this->updated_by))
        ];
    }
}
