<?php

namespace App\Http\Resources\Website;

use App\Models\Gallery;
use Illuminate\Http\Request;

class WebsiteGalleryDetailResource extends WebsiteResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        $photos = $this->imageUrls(Gallery::PHOTOS_TAG);

        return [
            'title' => $this->title,
            'title_ne' => $this->title_ne,
            'slug' => $this->slug,
            'description' => $this->description,
            'description_ne' => $this->description_ne,
            'date' => $this->event_date
                ? $this->event_date->format('M d, Y')
                : $this->created_at->format('M d, Y'),
            'cover' => $this->imageUrl(Gallery::COVER_TAG) ?? ($photos[0] ?? null),
            'images' => $photos,
            'photo_count' => count($photos),
            'seo_title' => $this->seo_title,
            'seo_description' => $this->seo_description,
            'seo_keywords' => $this->seo_keywords,
        ];
    }
}
