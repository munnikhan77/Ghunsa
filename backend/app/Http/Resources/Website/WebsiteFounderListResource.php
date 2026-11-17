<?php

namespace App\Http\Resources\Website;

use Illuminate\Http\Request;

class WebsiteFounderListResource extends WebsiteResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name' => $this->name,
            'name_ne' => $this->name_ne,
            'designation' => $this->designation,
            'designation_ne' => $this->designation_ne,
            'section_title' => $this->section_title,
            'section_title_ne' => $this->section_title_ne,
            'quote' => $this->quote,
            'quote_ne' => $this->quote_ne,
            'link' => $this->link,
            'sort_order' => $this->sort_order,
            'image' => $this->imageUrl('upload_founder'),
        ];
    }
}
