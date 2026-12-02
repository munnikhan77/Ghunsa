<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;

return new class extends Migration
{
    /**
     * A voice only reaches the website through a category, so the rows that
     * existed before categories did would silently disappear. Put them all in
     * one starter category the editor can rename or split up later.
     */
    public function up(): void
    {
        $voiceIds = DB::table('voices')->whereNull('deleted_at')->pluck('id');

        if ($voiceIds->isEmpty()) {
            return;
        }

        $categoryId = DB::table('voice_categories')->where('slug', 'student-voices')->value('id');

        if (! $categoryId) {
            $categoryId = DB::table('voice_categories')->insertGetId([
                'title' => 'Student Voices',
                'title_ne' => 'विद्यार्थीको आवाज',
                'slug' => 'student-voices',
                'sort_order' => 0,
                'status' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ]);
        }

        foreach ($voiceIds as $voiceId) {
            DB::table('voice_category_pivot')->updateOrInsert(
                ['voice_id' => $voiceId, 'category_id' => $categoryId],
                ['created_at' => now(), 'updated_at' => now()]
            );
        }
    }

    public function down(): void
    {
        // The category and its links go with the tables themselves.
    }
};
