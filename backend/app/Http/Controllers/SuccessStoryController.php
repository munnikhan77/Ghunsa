<?php

namespace App\Http\Controllers;

use YajTech\Crud\Controllers\CrudController;
use App\Models\SuccessStory;
use App\Http\Resources\SuccessStoryListResource;
use App\Http\Resources\SuccessStoryDetailResource;
use App\Http\Requests\SuccessStoryCreateRequest;
use App\Http\Requests\SuccessStoryUpdateRequest;
use App\Http\Resources\Website\WebsiteSuccessStoryListResource;
use Illuminate\Http\Request;

class SuccessStoryController extends CrudController
{
    public function __construct()
    {
        parent::__construct(
            SuccessStory::class,
            SuccessStoryDetailResource::class,
            SuccessStoryListResource::class,
            SuccessStoryCreateRequest::class,
            SuccessStoryUpdateRequest::class
        );
    }

    public function siteList(Request $request)
    {
        $page = $request->query('page', 1);
        $rowsPerPage = $request->query('rowsPerPage', 8);

        $query = SuccessStory::initializer()
            ->where('status', 1)
            ->orderBy('created_at', 'desc');

        $stories = $query->paginate($rowsPerPage, ['*'], 'page', $page);

        return WebsiteSuccessStoryListResource::collection($stories);
    }
}
