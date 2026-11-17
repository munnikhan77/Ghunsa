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
            'title_ne' => $this->title_ne,
            'short_description' => $this->short_description,
            'short_description_ne' => $this->short_description_ne,
            'slug' => $this->slug,
            'date' => ($this->published_at ?? $this->created_at)->format('M d, Y'),
            'image' => $this->imageUrl('upload_blog'),
            'categories' => WebsiteBlogCategoryResource::collection($this->categories),
        ];
    }
}
