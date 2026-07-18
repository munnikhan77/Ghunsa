<?php

namespace App\Http\Controllers;

use App\Http\Requests\SettingCreateRequest;
use App\Http\Requests\SettingUpdateRequest;
use App\Http\Resources\SettingDetailResource;
use App\Http\Resources\SettingListResource;
use App\Http\Resources\Website\WebsiteSettingResource;
use App\Models\Media;
use App\Models\Setting;
use Illuminate\Http\Request;
use YajTech\Crud\Controllers\CrudController;

class SettingController extends CrudController
{
    public function __construct()
    {
        parent::__construct(
            Setting::class,
            SettingDetailResource::class,
            SettingListResource::class,
            SettingCreateRequest::class,
            SettingUpdateRequest::class
        );
    }

    public function siteGroup($group)
    {
        $settings = Setting::where('group_name', $group)
            ->where('type', '!=', 'category')
            ->get();

        return WebsiteSettingResource::collection($settings);
    }

    public function group($group)
    {
        $settings = Setting::where('group_name', $group)
            ->where('type', '!=', 'category')
            ->get();

        return WebsiteSettingResource::collection($settings);
    }

    public function bulkUpdate(Request $request)
    {
        $items = $request->input('settings', []);

        foreach ($items as $item) {
            if (empty($item['key'])) {
                continue;
            }

            $setting = Setting::where('key', $item['key'])->first();

            if (!$setting) {
                continue;
            }

            if ($setting->type === 'image') {
                if (!empty($item['upload'])) {
                    $upload = $item['upload'];
                    $media = Media::findOrFail($upload['id'] ?? $upload);
                    $setting->syncMedia($media, 'upload_setting');
                }
                continue;
            }

            if ($setting->type === 'social_links') {
                $setting->extra = $item['extra'] ?? [];
                $setting->save();
                continue;
            }

            $setting->value = $item['value'] ?? null;
            $setting->save();
        }

        return response()->json(['message' => 'Settings updated successfully.']);
    }
}
