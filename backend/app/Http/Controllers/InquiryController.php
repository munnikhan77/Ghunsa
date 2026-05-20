<?php

namespace App\Http\Controllers;

use YajTech\Crud\Controllers\CrudController;
use App\Models\Inquiry;
use App\Http\Resources\InquiryListResource;
use App\Http\Resources\InquiryDetailResource;
use App\Http\Requests\InquiryCreateRequest;
use App\Http\Requests\InquiryUpdateRequest;

class InquiryController extends CrudController
{
    public function __construct()
    {
        parent::__construct(
            Inquiry::class,
            InquiryDetailResource::class,
            InquiryListResource::class,
            InquiryCreateRequest::class,
            InquiryUpdateRequest::class
        );
    }
}
