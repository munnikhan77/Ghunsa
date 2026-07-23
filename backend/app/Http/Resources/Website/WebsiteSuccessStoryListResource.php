<?php

namespace App\Http\Resources\Website;

use Illuminate\Http\Request;

class WebsiteSuccessStoryListResource extends WebsiteResource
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
            'title' => $this->title,
            'student_name' => $this->student_name,
            'school_name' => $this->school_name,
            'video_url' => $this->video_url,
            'image' => $this->imageUrl('upload_successstory'),
        ];
    }
}
