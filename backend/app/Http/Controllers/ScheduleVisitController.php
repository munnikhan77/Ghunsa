<?php

namespace App\Http\Controllers;

use YajTech\Crud\Controllers\CrudController;
use App\Models\ScheduleVisit;
use App\Http\Resources\ScheduleVisitListResource;
use App\Http\Resources\ScheduleVisitDetailResource;
use App\Http\Requests\ScheduleVisitCreateRequest;
use App\Http\Requests\ScheduleVisitUpdateRequest;
use App\Http\Requests\Website\VisitSiteRequest;
use YajTech\Crud\Helper\ApiResponse;

class ScheduleVisitController extends CrudController
{
    public function __construct()
    {
        parent::__construct(
            ScheduleVisit::class,
            ScheduleVisitDetailResource::class,
            ScheduleVisitListResource::class,
            ScheduleVisitCreateRequest::class,
            ScheduleVisitUpdateRequest::class
        );
    }

    public function siteCreate( VisitSiteRequest $request)
    {
        ScheduleVisit::create($request->validated());
        return ApiResponse::success("Schedule visit created successfully");
    }
}
