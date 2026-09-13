<?php

namespace Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Seeder;

class SettingSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // 1. Create main categories (parent_id = null)
        $general = Setting::firstOrCreate(
            ['key' => 'general_category'],
            [
                'group_name' => 'general',
                'label' => 'General Settings',
                'type' => 'category',
            ]
        );

        $social = Setting::firstOrCreate(
            ['key' => 'social_link'],
            [
                'group_name' => 'social',
                'label' => 'Social Links',
                'type' => 'category',
            ]
        );

        $home = Setting::firstOrCreate(
            ['key' => 'home_category'],
            [
                'group_name' => 'home',
                'label' => 'Home Page Settings',
                'type' => 'category',
            ]
        );

        $analytics = Setting::firstOrCreate(
            ['key' => 'analytics_category'],
            [
                'group_name' => 'analytics',
                'label' => 'Google Analytics',
                'type' => 'category',
            ]
        );

   

        // 3. General settings
        Setting::firstOrCreate(
            ['key' => 'sitename'],
            [
                'parent_id' => $general->id,
                'group_name' => 'general',
                'label' => 'Site Name',
                'type' => 'text',
            ]
        );

        Setting::firstOrCreate(
            ['key' => 'sitelogo'],
            [
                'parent_id' => $general->id,
                'group_name' => 'general',
                'label' => 'Site Logo',
                'type' => 'image',
            ]
        );

        Setting::firstOrCreate(
            ['key' => 'favicon'],
            [
                'parent_id' => $general->id,
                'group_name' => 'general',
                'label' => 'Favicon',
                'type' => 'image',
            ]
        );

        Setting::firstOrCreate(
            ['key' => 'footer_title'],
            [
                'parent_id' => $general->id,
                'group_name' => 'general',
                'label' => 'Footer Title',
                'type' => 'text',
            ]
        );

        Setting::firstOrCreate(
            ['key' => 'footer_description'],
            [
                'parent_id' => $general->id,
                'group_name' => 'general',
                'label' => 'Footer Description',
                'type' => 'textarea',
            ]
        );

        Setting::firstOrCreate(
            ['key' => 'footer_long_description'],
            [
                'parent_id' => $general->id,
                'group_name' => 'general',
                'label' => 'Footer Long Description',
                'type' => 'textarea',
            ]
        );

        Setting::firstOrCreate(
            ['key' => 'address'],
            [
                'parent_id' => $general->id,
                'group_name' => 'general',
                'label' => 'Address',
                'type' => 'text',
                'value' => 'Putalisadak, Kathmandu',
            ]
        );

        Setting::firstOrCreate(
            ['key' => 'email'],
            [
                'parent_id' => $general->id,
                'group_name' => 'general',
                'label' => 'Email',
                'type' => 'text',
                'value' => 'foundationghunsa@gmail.com',
            ]
        );

        Setting::firstOrCreate(
            ['key' => 'phone'],
            [
                'parent_id' => $general->id,
                'group_name' => 'general',
                'label' => 'Phone',
                'type' => 'text',
                'value' => '980-2333483',
            ]
        );
            Setting::firstOrCreate(
            ['key' => 'mapurl'],
            [
                'parent_id' => $general->id,
                'group_name' => 'general',
                'label' => 'Map Url',
                'type' => 'text',
                'value' => 'https://www.google.com/maps?ll=27.703197,85.322659&z=16&t=m&hl=en&gl=NP&mapclient=embed&q=Putalisadak+Kathmandu+44600',
            ]
        );

        // 4. Social settings
        Setting::firstOrCreate(
            ['key' => 'social_links'],
            [
                'parent_id' => $social->id,
                'group_name' => 'social',
                'label' => 'Social Links',
                'type' => 'social_links',
                'extra' => [],
            ]
        );

        Setting::firstOrCreate(
            ['key' => 'hero_title'],
            [
                'parent_id' => $home->id,
                'group_name' => 'home',
                'label' => 'Hero Title',
                'type' => 'text',
                'value' => 'Education For All, Everywhere.',
            ]
        );

        Setting::firstOrCreate(
            ['key' => 'hero_before_image'],
            [
                'parent_id' => $home->id,
                'group_name' => 'home',
                'label' => 'Hero Banner Before Image',
                'type' => 'image',
            ]
        );

        Setting::firstOrCreate(
            ['key' => 'hero_after_image'],
            [
                'parent_id' => $home->id,
                'group_name' => 'home',
                'label' => 'Hero Banner After Image',
                'type' => 'image',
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
}
