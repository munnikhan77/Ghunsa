<?php

use App\Models\Setting;
use Illuminate\Database\Migrations\Migration;

return new class extends Migration
{
    /**
     * Seed the settings rows that drive the website footer, so every piece of
     * it (background, headline, links, copyright, credit) is editable from the
     * admin panel instead of being hardcoded in the Nuxt component.
     */
    public function up(): void
    {
        $general = Setting::firstOrCreate(
            ['key' => 'general_category'],
            [
                'group_name' => 'general',
                'label' => 'General Settings',
                'type' => 'category',
            ]
        );

        foreach (self::footerSettings($general->id) as $attributes) {
            $key = $attributes['key'];
            unset($attributes['key']);

            Setting::firstOrCreate(['key' => $key], $attributes);
        }

        // Older installs already have these rows with empty values, so the copy
        // that used to be hardcoded in the Nuxt footer becomes the editable
        // starting point. Only ever fills blanks.
        self::fillBlanks('footer_title', [
            'value' => "Your Support *Changes*\nEverything.",
            'value_ne' => "तपाईंको सहयोगले सबै कुरा *परिवर्तन*\nगर्छ।",
        ]);

        self::fillBlanks('footer_description', [
            'value' => 'In the heart of the Ghunsa region, every contribution ripples through generations. Your kindness provides the tools for education, the stability of infrastructure, and the hope of a brighter tomorrow for mountain communities.',
            'value_ne' => 'घुन्सा क्षेत्रको हृदयमा, प्रत्येक सहयोग पुस्तौंसम्म फैलिन्छ। तपाईंको उदारताले शिक्षाका साधन, पूर्वाधारको स्थिरता र हिमाली समुदायका लागि उज्यालो भोलिको आशा प्रदान गर्छ।',
        ]);

        // The footer prints the Nepali name above the English one, so the site
        // name needs both halves filled in. Only ever fills blanks.
        self::fillBlanks('sitename', [
            'value' => 'Ghunsa Foundation',
            'value_ne' => 'घुन्सा फाउण्डेशन',
        ]);
    }

    /**
     * Write the given columns on an existing setting, but only where it is
     * still empty, so an editor's own copy is never overwritten.
     *
     * @param  array<string, string>  $columns
     */
    private static function fillBlanks(string $key, array $columns): void
    {
        $setting = Setting::where('key', $key)->first();

        if (!$setting) {
            return;
        }

        $dirty = false;

        foreach ($columns as $column => $value) {
            if (blank($setting->{$column})) {
                $setting->{$column} = $value;
                $dirty = true;
            }
        }

        if ($dirty) {
            $setting->save();
        }
    }

    public function down(): void
    {
        Setting::whereIn('key', collect(self::footerSettings(null))->pluck('key'))->forceDelete();
    }

    /**
     * @return array<int, array<string, mixed>>
     */
    private static function footerSettings(?int $parentId): array
    {
        return [
            [
                'key' => 'footer_bg_image',
                'parent_id' => $parentId,
                'group_name' => 'general',
                'label' => 'Footer Background Image',
                'type' => 'image',
            ],
            [
                'key' => 'footer_nav_links',
                'parent_id' => $parentId,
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
            ],
            [
                'key' => 'footer_copyright',
                'parent_id' => $parentId,
                'group_name' => 'general',
                'label' => 'Footer Copyright Text ({year} is replaced by the current year)',
                'type' => 'text',
                'value' => '© {year} One Window Pvt. Ltd. All Rights Reserved.',
                'value_ne' => '© {year} वन विन्डो प्रा. लि. सर्वाधिकार सुरक्षित।',
            ],
            [
                'key' => 'footer_developer_label',
                'parent_id' => $parentId,
                'group_name' => 'general',
                'label' => 'Footer Developer Label',
                'type' => 'text',
                'value' => 'Designed & Developed By',
                'value_ne' => 'डिजाइन र विकास',
            ],
            [
                'key' => 'footer_developer_name',
                'parent_id' => $parentId,
                'group_name' => 'general',
                'label' => 'Footer Developer Name',
                'type' => 'text',
                'value' => 'One Window Pvt. Ltd.',
                'value_ne' => 'वन विन्डो प्रा. लि.',
            ],
            [
                'key' => 'footer_developer_url',
                'parent_id' => $parentId,
                'group_name' => 'general',
                'label' => 'Footer Developer URL',
                'type' => 'text',
                'value' => 'https://sociair.com/',
            ],
            [
                'key' => 'footer_developer_logo',
                'parent_id' => $parentId,
                'group_name' => 'general',
                'label' => 'Footer Developer Logo',
                'type' => 'image',
            ],
        ];
    }
};
