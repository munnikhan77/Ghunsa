<?php

namespace App\Http\Controllers;

use App\Http\Requests\FounderCreateRequest;
use App\Http\Requests\FounderUpdateRequest;
use App\Http\Resources\FounderDetailResource;
use App\Http\Resources\FounderListResource;
use App\Http\Resources\Website\WebsiteFounderListResource;
use App\Models\Founder;
use Illuminate\Http\Request;
use YajTech\Crud\Controllers\CrudController;

class FounderController extends CrudController
{
    public function __construct()
    {
        parent::__construct(
            Founder::class,
            FounderDetailResource::class,
            FounderListResource::class,
            FounderCreateRequest::class,
            FounderUpdateRequest::class
        );
    }

    /**
     * Founders shown on the public site, in the order the editor set.
     *
     * Not paginated: the site renders every active founder as one slider,
     * and the list is small by nature.
     */
    public function siteList(Request $request)
    {
        $founders = Founder::initializer()
            ->where('status', 1)
            ->orderBy('sort_order')
            ->orderBy('id')
            ->get();

        return WebsiteFounderListResource::collection($founders);
    }
}
