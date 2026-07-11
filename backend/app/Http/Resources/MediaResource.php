<?php

namespace App\Http\Resources;

use Carbon\Carbon;
use Illuminate\Http\Resources\Json\JsonResource;
use Plank\Mediable\Exceptions\MediaUrlException;

class MediaResource extends JsonResource
{
    public function toArray($request)
    {
        return [
            'id' => $this->id,
            'path' => $this->resolveUrl(),
            'caption' => $this->caption,
            'filename' => $this->filename,
            'mime_type' => $this->mime_type,
            'extension' => $this->extension,
            'aggregate_type' => $this->aggregate_type,
            'size' => $this->size,
            'created_at' => $this->created_at,
            'created_by' => $this->creator ? [
                'id' => $this->creator->id,
                'name' => $this->creator->name,
            ] : null,
        ];
    }

    private function resolveUrl(): string
    {
        try {
            return $this->getTemporaryUrl(Carbon::now()->addDays(7));
        } catch (MediaUrlException) {
            return $this->getUrl();
        }
    }
}
