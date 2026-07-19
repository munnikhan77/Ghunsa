<?php

namespace App\Http\Controllers;

use YajTech\Crud\Controllers\CrudController;
use App\Models\BlogCategory;
use App\Http\Resources\BlogCategoryListResource;
use App\Http\Resources\BlogCategoryDetailResource;
use App\Http\Requests\BlogCategoryCreateRequest;
use App\Http\Requests\BlogCategoryUpdateRequest;
use App\Http\Resources\Website\WebsiteBlogCategoryResource;

class BlogCategoryController extends CrudController
{
    public function __construct()
    {
        parent::__construct(
            BlogCategory::class,
            BlogCategoryDetailResource::class,
            BlogCategoryListResource::class,
            BlogCategoryCreateRequest::class,
            BlogCategoryUpdateRequest::class
        );
    }

    public function siteList()
    {
        $categories = BlogCategory::where('status', 1)->orderBy('title')->get();

        return WebsiteBlogCategoryResource::collection($categories);
    }
}
