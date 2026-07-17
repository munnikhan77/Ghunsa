<?php

namespace App\Http\Resources\Website;

use Illuminate\Http\Request;

class WebsiteProjectDetailResource extends WebsiteResource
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
            'slug' => $this->slug,
            'short_description' => $this->short_description,
            'description' => $this->description,
            'date' => $this->created_at->format('M d, Y'),
            'image' => $this->imageUrl('upload_project'),
        ];
    }
}
