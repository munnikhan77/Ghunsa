<?php

namespace App\Http\Resources\Website;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class WebsiteVoiceCategoryResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'title' => $this->title,
            'title_ne' => $this->title_ne,
            'slug' => $this->slug,
            'short_description' => $this->short_description,
            'short_description_ne' => $this->short_description_ne,
        ];
    }
}
