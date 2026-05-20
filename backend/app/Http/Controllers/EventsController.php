<?php

namespace App\Http\Controllers;

use YajTech\Crud\Controllers\CrudController;
use App\Models\Events;
use App\Http\Resources\EventsListResource;
use App\Http\Resources\EventsDetailResource;
use App\Http\Requests\EventsCreateRequest;
use App\Http\Requests\EventsUpdateRequest;

class EventsController extends CrudController
{
    public function __construct()
    {
        parent::__construct(
            Events::class,
            EventsDetailResource::class,
            EventsListResource::class,
            EventsCreateRequest::class,
            EventsUpdateRequest::class
        );
    }
}
