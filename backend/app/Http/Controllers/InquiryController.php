<?php

namespace App\Http\Controllers;

use YajTech\Crud\Controllers\CrudController;
use App\Models\Inquiry;
use App\Http\Resources\InquiryListResource;
use App\Http\Resources\InquiryDetailResource;
use App\Http\Requests\InquiryCreateRequest;
use App\Http\Requests\InquiryUpdateRequest;
use App\Http\Requests\Website\InquirySiteRequest;
use App\Support\SimpleXlsx;
use Illuminate\Http\Request;
use YajTech\Crud\Helper\ApiResponse;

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

    public function siteCreate(InquirySiteRequest $request)
    {
        Inquiry::create($request->validated());

        return ApiResponse::success("Inquiry created successfully");
    }

    public function export(Request $request)
    {
        $rowsPerPage = max((int) $request->get('rowsPerPage', 1000), 1);
        $fileName = ($request->get('exportName') ?: 'inquiries') . '_' . now()->format('Y-m-d_H-i-s') . '.xls';

        $inquiries = Inquiry::initializer()
            ->limit($rowsPerPage)
            ->get(['full_name', 'email', 'phone_number', 'description']);

        $rows = $inquiries->values()->map(function (Inquiry $inquiry, int $index) {
            return [
                $index + 1,
                $inquiry->full_name,
                $inquiry->email,
                $inquiry->phone_number,
                $inquiry->description,
            ];
        })->all();

        $excel = SimpleXlsx::make('Inquiries', [
            'S.N',
            'Full Name',
            'Email',
            'Phone Number',
            'Description',
        ], $rows);

        return ApiResponse::successData([
            'file_name' => $fileName,
            'content' => $excel,
        ], 'Export completed successfully');
    }
}
