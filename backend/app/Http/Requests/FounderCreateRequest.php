<?php

namespace App\Http\Requests;

use App\Models\Founder;
use Illuminate\Foundation\Http\FormRequest;
use YajTech\Crud\Helper\RequestValidationHelper;

class FounderCreateRequest extends FormRequest
{
    public function authorize()
    {
        return true;
    }

    public function rules()
    {
        $model = new Founder();

        return RequestValidationHelper::makeRules($model, 'create');
    }
}
