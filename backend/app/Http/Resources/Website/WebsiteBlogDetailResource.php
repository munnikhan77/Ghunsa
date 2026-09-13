<?php

namespace App\Http\Resources\Website;

use Illuminate\Http\Request;

class WebsiteBlogDetailResource extends WebsiteResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            // 'id' => $this->id,
            'title' => $this->title,
            'slug' => $this->slug,
            'short_description' => $this->short_description,
            'description' => $this->description,
            'date' => ($this->published_at ?? $this->created_at)->format('M d, Y'),
            'image' => $this->imageUrl('upload_blog'),
            'categories' => WebsiteBlogCategoryResource::collection($this->categories),
        ];
    }
}
