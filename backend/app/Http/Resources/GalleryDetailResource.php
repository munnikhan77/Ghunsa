<?php

namespace App\Http\Resources;

use App\Models\Gallery;
use Carbon\Carbon;
use Illuminate\Http\Resources\Json\JsonResource;

class GalleryDetailResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            ...parent::toArray($request),
            'title_ne' => $this->title_ne,
            'description_ne' => $this->description_ne,
            'edit_button' => true,
            'delete_button' => true,
            'upload' => new MediaResource($this->firstMedia(Gallery::COVER_TAG)),
            'upload_multiple' => MediaResource::collection($this->getMedia(Gallery::PHOTOS_TAG)),
            'photo_count' => $this->getMedia(Gallery::PHOTOS_TAG)->count(),
            'event_date' => $this->event_date
                ? Carbon::parse($this->event_date)->format('Y/m/d')
                : null,
            'event_date_parsed' => $this->event_date
                ? Carbon::parse($this->event_date)->toFormattedDayDateString()
                : null,
            'created_at' => Carbon::parse($this->created_at)->toFormattedDayDateString(),
            'updated_at' => Carbon::parse($this->updated_at)->toFormattedDayDateString(),
        ];
    }
}
