<?php

namespace App\Http\Controllers;

use YajTech\Crud\Controllers\CrudController;
use App\Models\Gallery;
use App\Http\Resources\GalleryListResource;
use App\Http\Resources\GalleryDetailResource;
use App\Http\Requests\GalleryCreateRequest;
use App\Http\Requests\GalleryUpdateRequest;
use App\Http\Resources\Website\WebsiteGalleryDetailResource;
use App\Http\Resources\Website\WebsiteGalleryListResource;
use Illuminate\Http\Request;

class GalleryController extends CrudController
{
    public function __construct()
    {
        parent::__construct(
            Gallery::class,
            GalleryDetailResource::class,
            GalleryListResource::class,
            GalleryCreateRequest::class,
            GalleryUpdateRequest::class
        );
    }

    public function siteList(Request $request)
    {
        $page = $request->query('page', 1);
        $rowsPerPage = $request->query('rowsPerPage', 9);

        $query = Gallery::initializer()
            ->where('status', 1)
            ->orderByRaw('event_date IS NULL, event_date DESC')
            ->orderBy('created_at', 'desc');

        $galleries = $query->paginate($rowsPerPage, ['*'], 'page', $page);

        return WebsiteGalleryListResource::collection($galleries);
    }

    public function siteDetail($id)
    {
        $gallery = Gallery::initializer()
            ->where('status', 1)
            ->where('slug', $id)
            ->first();

        if (! $gallery) {
            return response()->json(['message' => 'Album not found.'], 404);
        }

        return new WebsiteGalleryDetailResource($gallery);
    }
}
