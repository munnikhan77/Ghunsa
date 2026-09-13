<?php

namespace App\Http\Resources\Website;

use Illuminate\Http\Request;

class WebsiteBlogListResource extends WebsiteResource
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
            'short_description' => $this->short_description,
            'slug' => $this->slug,
            'date' => ($this->published_at ?? $this->created_at)->format('M d, Y'),
            'image' => $this->imageUrl('upload_blog'),
            'categories' => WebsiteBlogCategoryResource::collection($this->categories),
        ];
    }
}
