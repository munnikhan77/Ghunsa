<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class MediaUploadRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        if ($this->hasFile('uploaded_file') && !is_array($this->file('uploaded_file'))) {
            $this->merge(['uploaded_file' => [$this->file('uploaded_file')]]);
        }
    }

    public function rules(): array
    {
        return [
            'uploaded_file' => 'required|array',
            'uploaded_file.*' => [
                'file',
                'mimes:jpeg,gif,png,webp,avif,pdf,mp4,mov,avi,mpeg,quicktime,mp3,wav,aac,ogg,webm,doc,docx,zip,xls,xlsx,txt',
                'max:202400',
            ],
            'upload_for' => 'required|string',
        ];
    }
}
