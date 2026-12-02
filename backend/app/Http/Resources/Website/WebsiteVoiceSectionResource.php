<?php

namespace App\Http\Resources\Website;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * One homepage row: the category, the handful of voices shown in it, and the
 * full count so the page can decide whether "See all" is worth showing.
 */
class WebsiteVoiceSectionResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'title' => $this->title,
            'title_ne' => $this->title_ne,
            'slug' => $this->slug,
            'short_description' => $this->short_description,
            'short_description_ne' => $this->short_description_ne,
            'total' => $this->voices_count,
            'voices' => WebsiteVoiceListResource::collection($this->voices),
        ];
    }
}
