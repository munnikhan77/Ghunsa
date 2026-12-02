<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use YajTech\Crud\Helper\RequestValidationHelper;
use App\Models\ScheduleVisit;

class ScheduleVisitUpdateRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
         $model = new ScheduleVisit();

         return RequestValidationHelper::makeRules($model, 'update');
    }
}
