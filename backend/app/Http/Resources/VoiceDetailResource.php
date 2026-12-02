<?php

namespace App\Http\Resources;

use Illuminate\Http\Resources\Json\JsonResource;

class VoiceDetailResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            ...parent::toArray($request),
            'edit_button' => true,
            'delete_button' => true,
            'upload' => new MediaResource($this->firstMedia('upload_voice')),
            // The form's category picker is a multi-select of ids, so the
            // detail payload has to hand back ids, not the related rows.
            'categories' => $this->categories->pluck('id'),
            'category_titles' => $this->categories->pluck('title')->implode(', '),
        ];
    }
}
