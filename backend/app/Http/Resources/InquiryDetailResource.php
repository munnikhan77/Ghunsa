<?php

namespace App\Http\Resources;

use Carbon\Carbon;
use Illuminate\Http\Resources\Json\JsonResource;

class InquiryDetailResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            ...parent::toArray($request),
            'delete_button' => true,

            'created_at' => Carbon::parse($this->created_at)->toFormattedDayDateString(),
            'updated_at' => Carbon::parse($this->updated_at)->toFormattedDayDateString(),
        ];
    }
}
