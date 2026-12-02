<?php

namespace App\Http\Resources\Website;

use Illuminate\Http\Request;

class WebsiteSettingResource extends WebsiteResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'key' => $this->key,
            'label' => $this->label,
            'type' => $this->type,
            'value' => $this->value,
            'value_ne' => $this->value_ne,
            'extra' => $this->extra,
            'image' => $this->media_path,
        ];
    }
}
