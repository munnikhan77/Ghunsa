<?php

namespace App\Http\Controllers;

use YajTech\Crud\Controllers\CrudController;
use App\Models\Events;
use App\Http\Resources\EventsListResource;
use App\Http\Resources\EventsDetailResource;
use App\Http\Requests\EventsCreateRequest;
use App\Http\Requests\EventsUpdateRequest;
use App\Http\Resources\Website\WebsiteEventDetailResource;
use App\Http\Resources\Website\WebsiteEventListResource;
use Illuminate\Http\Request;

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

    public function siteList(Request $request)
    {
        $page = $request->query('page',1);
        $rowsPerPage = $request->query('rowsPerPage',9);
        $query = Events::initializer()
            ->where('status', 1)
            ->orderBy('created_at', 'desc');

        $events = $query->paginate($rowsPerPage, ['*'], 'page', $page);
        // $events = $query->get;

        return WebsiteEventListResource::collection($events);
    }
    
    public function siteDetail($id)
    {
        $event = Events::initializer()
            ->where('slug', $id)->first();
            
        return new WebsiteEventDetailResource($event);
        
    }
}
