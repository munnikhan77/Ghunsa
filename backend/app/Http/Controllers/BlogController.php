<?php

namespace App\Http\Controllers;

use YajTech\Crud\Controllers\CrudController;
use App\Models\Blog;
use App\Http\Resources\BlogListResource;
use App\Http\Resources\BlogDetailResource;
use App\Http\Requests\BlogCreateRequest;
use App\Http\Requests\BlogUpdateRequest;
use App\Http\Resources\Website\WebsiteBlogDetailResource;
use App\Http\Resources\Website\WebsiteBlogListResource;
use Illuminate\Http\Request;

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

     public function siteList(Request $request)
    {
        $page = $request->query('page', 1);
        $rowsPerPage = $request->query('rowsPerPage', 9);
        $category = $request->query('category');

        $query = Blog::initializer()
            ->with('categories')
            ->where('status', 1)
            ->when($category, fn ($q) => $q->whereHas('categories', fn ($q) => $q->where('slug', $category)))
            ->orderByRaw('COALESCE(published_at, created_at) DESC');

        $blogs = $query->paginate($rowsPerPage, ['*'], 'page', $page);

        return WebsiteBlogListResource::collection($blogs);
    }

    public function siteDetail($id)
    {
        $blog = Blog::initializer()
            ->with('categories')
            ->where('slug', $id)->first();

        return new WebsiteBlogDetailResource($blog);
    }
}
