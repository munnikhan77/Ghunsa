<?php

namespace App\Http\Controllers;

use App\Http\Requests\VoiceCategoryCreateRequest;
use App\Http\Requests\VoiceCategoryUpdateRequest;
use App\Http\Resources\VoiceCategoryDetailResource;
use App\Http\Resources\VoiceCategoryListResource;
use App\Http\Resources\Website\WebsiteVoiceCategoryResource;
use App\Models\VoiceCategory;
use YajTech\Crud\Controllers\CrudController;

class VoiceCategoryController extends CrudController
{
    public function __construct()
    {
        parent::__construct(
            VoiceCategory::class,
            VoiceCategoryDetailResource::class,
            VoiceCategoryListResource::class,
            VoiceCategoryCreateRequest::class,
            VoiceCategoryUpdateRequest::class
        );
    }

    /**
     * The filter chips on /voices — only categories that have something to
     * show, in the editor's own order.
     */
    public function siteList()
    {
        $categories = VoiceCategory::where('status', 1)
            ->whereHas('voices', fn ($q) => $q->where('status', 1))
            ->orderBy('sort_order')
            ->orderBy('title')
            ->get();

        return WebsiteVoiceCategoryResource::collection($categories);
    }
}
