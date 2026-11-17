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
                'value' => 'Ghunsa Foundation',
                'value_ne' => 'घुन्सा फाउण्डेशन',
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

        // The footer renders *word* as a highlighted word and \n as a line
        // break, so the headline keeps its styling while staying editable.
        Setting::firstOrCreate(
            ['key' => 'footer_title'],
            [
                'parent_id' => $general->id,
                'group_name' => 'general',
                'label' => 'Footer Title (*word* is highlighted, \n breaks the line)',
                'type' => 'textarea',
                'value' => "Your Support *Changes*\nEverything.",
                'value_ne' => "तपाईंको सहयोगले सबै कुरा *परिवर्तन*\nगर्छ।",
            ]
        );

        Setting::firstOrCreate(
            ['key' => 'footer_description'],
            [
                'parent_id' => $general->id,
                'group_name' => 'general',
                'label' => 'Footer Description',
                'type' => 'textarea',
                'value' => 'In the heart of the Ghunsa region, every contribution ripples through generations. Your kindness provides the tools for education, the stability of infrastructure, and the hope of a brighter tomorrow for mountain communities.',
                'value_ne' => 'घुन्सा क्षेत्रको हृदयमा, प्रत्येक सहयोग पुस्तौंसम्म फैलिन्छ। तपाईंको उदारताले शिक्षाका साधन, पूर्वाधारको स्थिरता र हिमाली समुदायका लागि उज्यालो भोलिको आशा प्रदान गर्छ।',
            ]
        );

        Setting::firstOrCreate(
            ['key' => 'footer_bg_image'],
            [
                'parent_id' => $general->id,
                'group_name' => 'general',
                'label' => 'Footer Background Image',
                'type' => 'image',
            ]
        );

        Setting::firstOrCreate(
            ['key' => 'footer_nav_links'],
            [
                'parent_id' => $general->id,
                'group_name' => 'general',
                'label' => 'Footer Navigation Links',
                'type' => 'links',
                'extra' => [
                    ['label' => 'About Us', 'label_ne' => 'हाम्रोबारे', 'to' => '/about'],
                    ['label' => 'Events', 'label_ne' => 'कार्यक्रमहरू', 'to' => '/events'],
                    ['label' => 'Blogs', 'label_ne' => 'ब्लगहरू', 'to' => '/blogs'],
                    ['label' => 'Projects', 'label_ne' => 'परियोजनाहरू', 'to' => '/projects'],
                    ['label' => 'Contact Us', 'label_ne' => 'सम्पर्क गर्नुहोस्', 'to' => '/contact'],
                ],
            ]
        );

        Setting::firstOrCreate(
            ['key' => 'footer_copyright'],
            [
                'parent_id' => $general->id,
                'group_name' => 'general',
                'label' => 'Footer Copyright Text ({year} is replaced by the current year)',
                'type' => 'text',
                'value' => '© {year} One Window Pvt. Ltd. All Rights Reserved.',
                'value_ne' => '© {year} वन विन्डो प्रा. लि. सर्वाधिकार सुरक्षित।',
            ]
        );

        Setting::firstOrCreate(
            ['key' => 'footer_developer_label'],
            [
                'parent_id' => $general->id,
                'group_name' => 'general',
                'label' => 'Footer Developer Label',
                'type' => 'text',
                'value' => 'Designed & Developed By',
                'value_ne' => 'डिजाइन र विकास',
            ]
        );

        Setting::firstOrCreate(
            ['key' => 'footer_developer_name'],
            [
                'parent_id' => $general->id,
                'group_name' => 'general',
                'label' => 'Footer Developer Name',
                'type' => 'text',
                'value' => 'One Window Pvt. Ltd.',
                'value_ne' => 'वन विन्डो प्रा. लि.',
            ]
        );

        Setting::firstOrCreate(
            ['key' => 'footer_developer_url'],
            [
                'parent_id' => $general->id,
                'group_name' => 'general',
                'label' => 'Footer Developer URL',
                'type' => 'text',
                'value' => 'https://sociair.com/',
            ]
        );

        Setting::firstOrCreate(
            ['key' => 'footer_developer_logo'],
            [
                'parent_id' => $general->id,
                'group_name' => 'general',
                'label' => 'Footer Developer Logo',
                'type' => 'image',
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
