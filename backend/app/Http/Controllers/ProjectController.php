<?php

namespace App\Http\Controllers;

use YajTech\Crud\Controllers\CrudController;
use App\Models\Project;
use App\Http\Resources\ProjectListResource;
use App\Http\Resources\ProjectDetailResource;
use App\Http\Requests\ProjectCreateRequest;
use App\Http\Requests\ProjectUpdateRequest;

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
}
