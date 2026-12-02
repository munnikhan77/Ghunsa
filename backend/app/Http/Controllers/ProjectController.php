<?php

namespace App\Http\Controllers;

use YajTech\Crud\Controllers\CrudController;
use App\Models\Project;
use App\Http\Resources\ProjectListResource;
use App\Http\Resources\ProjectDetailResource;
use App\Http\Requests\ProjectCreateRequest;
use App\Http\Requests\ProjectUpdateRequest;
use App\Http\Resources\Website\WebsiteProjectDetailResource;
use App\Http\Resources\Website\WebsiteProjectListResource;
use Illuminate\Http\Request;

class ProjectController extends CrudController
{
    public function __construct()
    {
        parent::__construct(
            Project::class,
            ProjectDetailResource::class,
            ProjectListResource::class,
            ProjectCreateRequest::class,
            ProjectUpdateRequest::class
        );
    }

    public function siteList(Request $request)
    {
        $page = $request->query('page', 1);
        $rowsPerPage = $request->query('rowsPerPage', 9);

        $query = Project::initializer()
            ->where('status', 1)
            ->orderBy('created_at', 'desc');

        $projects = $query->paginate($rowsPerPage, ['*'], 'page', $page);

        return WebsiteProjectListResource::collection($projects);
    }

    public function siteDetail($id)
    {
        $project = Project::initializer()
            ->where('slug', $id)->first();

        return new WebsiteProjectDetailResource($project);
    }
}
