<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class SuccessStoryDetailResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            ...parent::toArray($request),
            'edit_button' => true,
            'delete_button' => true,
            'upload' => new MediaResource($this->firstMedia('upload_successstory')),
        ];
    }
}
