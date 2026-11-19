<?php

namespace App\Http\Controllers;

use App\Http\Requests\VoiceCreateRequest;
use App\Http\Requests\VoiceUpdateRequest;
use App\Http\Resources\VoiceDetailResource;
use App\Http\Resources\VoiceListResource;
use App\Http\Resources\Website\WebsiteVoiceListResource;
use App\Http\Resources\Website\WebsiteVoiceSectionResource;
use App\Models\Voice;
use App\Models\VoiceCategory;
use Illuminate\Http\Request;
use YajTech\Crud\Controllers\CrudController;

class VoiceController extends CrudController
{
    /** How many voices a homepage row shows before "See all". */
    private const HOME_PER_CATEGORY = 4;

    /** Eager-loaded so the admin list can print category titles per row. */
    public array $withAll = ['categories'];

    public function __construct()
    {
        parent::__construct(
            Voice::class,
            VoiceDetailResource::class,
            VoiceListResource::class,
            VoiceCreateRequest::class,
            VoiceUpdateRequest::class
        );
    }

    /**
     * The /voices page: every voice, newest first, narrowed to one category
     * when the visitor picks a chip.
     */
    public function siteList(Request $request)
    {
        $page = $request->query('page', 1);
        $rowsPerPage = $request->query('rowsPerPage', 8);
        $category = $request->query('category');

        $query = Voice::initializer()
            ->with('categories')
            ->where('status', 1)
            ->when($category, fn ($q) => $q->whereHas(
                'categories',
                fn ($q) => $q->where('slug', $category)
            ))
            ->orderBy('created_at', 'desc');

        $voices = $query->paginate($rowsPerPage, ['*'], 'page', $page);

        return WebsiteVoiceListResource::collection($voices);
    }

    /**
     * The homepage block: one row per category, each with its newest few
     * voices. Categories with nothing published are left out rather than
     * rendering an empty row.
     */
    public function siteSections(Request $request)
    {
        $perCategory = (int) $request->query('perCategory', self::HOME_PER_CATEGORY);

        $categories = VoiceCategory::where('status', 1)
            ->withCount(['voices' => fn ($q) => $q->where('status', 1)])
            ->with(['voices' => fn ($q) => $q
                ->where('status', 1)
                ->orderBy('voices.created_at', 'desc')
                ->limit($perCategory),
            ])
            ->orderBy('sort_order')
            ->orderBy('title')
            ->get()
            ->filter(fn ($category) => $category->voices->isNotEmpty())
            ->values();

        return WebsiteVoiceSectionResource::collection($categories);
    }
}
