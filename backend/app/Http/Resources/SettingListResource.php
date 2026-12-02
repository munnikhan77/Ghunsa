<?php

namespace App\Http\Resources;

use App\Models\Setting;
use Illuminate\Http\Resources\Json\JsonResource;
use YajTech\Crud\Helper\ResourceHelper;

class SettingListResource extends JsonResource
{
    public function toArray($request)
    {
        $model = new Setting();

        return ResourceHelper::makeResource($model, $this);
    }
}
