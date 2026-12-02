<?php

namespace App\Http\Resources\Website;

use Illuminate\Http\Request;

class WebsiteEventDetailResource extends WebsiteResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $images = $this->imageUrls('upload_events');

        return [
            // 'id' => $this->id,
            'title' => $this->title,
            'title_ne' => $this->title_ne,
            'slug' => $this->slug,
            'short_description' => $this->short_description,
            'short_description_ne' => $this->short_description_ne,
            'description' => $this->description,
            'description_ne' => $this->description_ne,
            'date' => $this->created_at->format('M d, Y'),
            'image' => $images[0] ?? null,
            'images' => array_slice($images, 1),
        ];
    }
}
