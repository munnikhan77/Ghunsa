<?php

namespace App\Http\Controllers;

use YajTech\Crud\Controllers\CrudController;
use App\Models\SuccessStory;
use App\Http\Resources\SuccessStoryListResource;
use App\Http\Resources\SuccessStoryDetailResource;
use App\Http\Requests\SuccessStoryCreateRequest;
use App\Http\Requests\SuccessStoryUpdateRequest;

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
}
