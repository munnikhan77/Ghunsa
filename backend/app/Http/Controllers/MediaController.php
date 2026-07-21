<?php

namespace App\Http\Controllers;

use App\Http\Requests\MediaUploadRequest;
use App\Http\Resources\MediaResource;
use App\Models\Media;
use App\Services\MediaUploadService;
use Illuminate\Http\Request;

class MediaController extends Controller
{
    public function index(Request $request)
    {
        $filters = json_decode($request->query('filters', '{}'), true) ?: [];

        $media = Media::query()
            ->with('creator')
            ->when($filters['query'] ?? null, function ($query, $search) {
                $query->where(function ($q) use ($search) {
                    $q->where('filename', 'like', "%{$search}%")
                        ->orWhere('caption', 'like', "%{$search}%");
                });
            })
            ->when($filters['aggregate_type'] ?? null, function ($query, $type) {
                $query->where('aggregate_type', $type);
            })
            ->latest()
            ->paginate(24);

        return MediaResource::collection($media);
    }

    public function upload(MediaUploadRequest $request)
    {
        try {
            $uploaded = MediaUploadService::upload(
                $request->file('uploaded_file'),
                $request->string('upload_for')->toString()
            );

            return response()->json(['data' => MediaResource::collection($uploaded)]);
        } catch (\Throwable $e) {
            report($e);

            return response()->json(['message' => 'Failed to upload file'], 500);
        }
    }

    public function update(Request $request, Media $media)
    {
        $media->update($request->validate([
            'caption' => 'nullable|string|max:255',
        ]));

        return response()->json(['data' => new MediaResource($media)]);
    }

    public function destroy(Media $media)
    {
        $media->delete();

        return response()->json(['message' => 'Media deleted.']);
    }
}
