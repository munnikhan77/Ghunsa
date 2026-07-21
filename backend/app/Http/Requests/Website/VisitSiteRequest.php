<?php

namespace App\Http\Requests\Website;

use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Foundation\Http\FormRequest;

class VisitSiteRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return true;
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'full_name' => 'required|string|min:3|max:50',
            'phone_number' => 'required|string|min:10|max:20',
            'position' => 'required|string|min:3|max:50',
            'description' => 'nullable|string|min:10|max:200',
            'district' => 'required|string|min:3|max:50',
            'municipality' => 'required|string|min:3|max:50',
            'visit_date' => 'required|date|after:now',
        ];
    }
}
