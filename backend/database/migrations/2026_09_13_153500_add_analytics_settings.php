<?php

use App\Models\Setting;
use Illuminate\Database\Migrations\Migration;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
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

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Setting::whereIn('key', ['ga_measurement_id', 'ga_embed_url', 'analytics_category'])->delete();
    }
};
