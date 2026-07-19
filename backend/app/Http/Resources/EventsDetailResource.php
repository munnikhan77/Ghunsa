<?php

namespace App\Http\Resources;
use Carbon\Carbon;

use Illuminate\Http\Resources\Json\JsonResource;

class EventsDetailResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            ...parent::toArray($request),
            'edit_button' => true,
            'delete_button' => true,
            'upload_multiple' => MediaResource::collection($this->getMedia('upload_events')),
            'created_at' => Carbon::parse($this->created_at)->toFormattedDayDateString(),
            // 'created_by' => UserSimpleResource::make(User::find($this->created_by)),
            'updated_at' => Carbon::parse($this->updated_at)->toFormattedDayDateString(),
            // 'updated_by' => UserSimpleResource::make(User::find($this->updated_by))
            
        ];
    }
}
