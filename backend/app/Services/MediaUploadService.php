<?php

namespace App\Services;

use Plank\Mediable\Facades\MediaUploader;

class MediaUploadService
{
    public static function upload(array $files, string $uploadFor): array
    {
        $uploaded = [];

        foreach ($files as $file) {
            $media = MediaUploader::fromSource($file)
                ->toDestination(config('filesystems.default'), self::directoryFor($uploadFor))
                ->makePublic()
                ->upload();

            $media->forceFill([
                'caption' => $media->filename,
                'created_by' => auth()->id(),
            ])->save();

            $uploaded[] = $media;
        }

        return $uploaded;
    }

    private static function directoryFor(string $uploadFor): string
    {
        $now = now();

        return "{$now->year}/{$now->month}/{$now->day}/{$uploadFor}";
    }
}
