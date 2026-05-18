<?php

namespace App\Http\Controllers;

use YajTech\Crud\Controllers\CrudController;
use App\Models\Blog;
use App\Http\Resources\BlogListResource;
use App\Http\Resources\BlogDetailResource;
use App\Http\Requests\BlogCreateRequest;
use App\Http\Requests\BlogUpdateRequest;

class BlogController extends CrudController
{
    public function __construct()
    {
        parent::__construct(
            Blog::class,
            BlogDetailResource::class,
            BlogListResource::class,
            BlogCreateRequest::class,
            BlogUpdateRequest::class
        );
    }
}
