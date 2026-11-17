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
        $this->ensureGroupSettings($group);

        $settings = Setting::where('group_name', $group)
            ->where('type', '!=', 'category')
            ->get();

        return WebsiteSettingResource::collection($settings);
    }

    public function group($group)
    {
        $this->ensureGroupSettings($group);

        $settings = Setting::where('group_name', $group)
            ->where('type', '!=', 'category')
            ->get();

        return WebsiteSettingResource::collection($settings);
    }

    private function ensureGroupSettings(string $group): void
    {
        if ($group !== 'analytics') {
            return;
        }

        $analytics = Setting::firstOrCreate(
            ['key' => 'analytics_category'],
            [
                'group_name' => 'analytics',
                'label' => 'Google Analytics',
                'type' => 'category',
            ]
        );

        Setting::firstOrCreate(
            ['key' => 'ga_measurement_id'],
            [
                'parent_id' => $analytics->id,
                'group_name' => 'analytics',
                'label' => 'Google Analytics Measurement ID (G-XXXXXXXX)',
                'type' => 'text',
            ]
        );

        Setting::firstOrCreate(
            ['key' => 'ga_embed_url'],
            [
                'parent_id' => $analytics->id,
                'group_name' => 'analytics',
                'label' => 'Google Analytics Report Embed URL',
                'type' => 'textarea',
            ]
        );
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

            // Repeater-style settings (social links, footer nav links) keep
            // their rows in `extra` instead of a scalar value.
            if (in_array($setting->type, ['social_links', 'links'], true)) {
                $setting->extra = $item['extra'] ?? [];
                $setting->save();
                continue;
            }

            // Only touch a column the request actually carries: a form that
            // edits English alone must not blank out the Nepali copy.
            if (array_key_exists('value', $item)) {
                $setting->value = $item['value'];
            }

            if (array_key_exists('value_ne', $item)) {
                $setting->value_ne = $item['value_ne'];
            }

            $setting->save();
        }

        return response()->json(['message' => 'Settings updated successfully.']);
    }
}
