<?php

namespace App\Http\Resources\Website;

use Carbon\Carbon;
use Illuminate\Http\Resources\Json\JsonResource;
use Plank\Mediable\Exceptions\MediaUrlException;

class WebsiteResource extends JsonResource
{
    protected function imageUrl(string $tag): ?string
    {
        $media = $this->firstMedia($tag);

        if (! $media) {
            return null;
        }

        try {
            return $media->getTemporaryUrl(Carbon::now()->addDays(7));
        } catch (MediaUrlException) {
            return $media->getUrl();
        }
    }

    protected function imageUrls(string $tag): array
    {
        return $this->getMedia($tag)->map(function ($media) {
            try {
                return $media->getTemporaryUrl(Carbon::now()->addDays(7));
            } catch (MediaUrlException) {
                return $media->getUrl();
            }
        })->values()->all();
    }
}
