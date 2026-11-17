<?php

namespace App\Http\Resources\Website;

use Illuminate\Http\Request;

class WebsiteVoiceListResource extends WebsiteResource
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
            'card_type' => $this->card_type,
            'card_type_ne' => $this->card_type_ne,
            'title' => $this->title,
            'title_ne' => $this->title_ne,
            'student_name' => $this->student_name,
            'student_name_ne' => $this->student_name_ne,
            'school_name' => $this->school_name,
            'school_name_ne' => $this->school_name_ne,
            'video_url' => $this->video_url,
            'image' => $this->imageUrl('upload_voice'),
            'categories' => WebsiteVoiceCategoryResource::collection(
                $this->whenLoaded('categories')
            ),
        ];
    }
}
