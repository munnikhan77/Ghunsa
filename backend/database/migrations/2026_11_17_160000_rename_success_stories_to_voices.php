<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * "Success stories" are now "voices" everywhere — menu, routes and website
     * section. The rows themselves do not change, only the names around them.
     */
    public function up(): void
    {
        if (Schema::hasTable('success_stories') && ! Schema::hasTable('voices')) {
            Schema::rename('success_stories', 'voices');
        }

        // Mediable stores the owning class and a tag built from it
        // ('upload_' . strtolower(class_basename($model))), so every attached
        // thumbnail would be orphaned by the rename if these were left behind.
        DB::table('mediables')
            ->where('mediable_type', 'App\\Models\\SuccessStory')
            ->update([
                'mediable_type' => 'App\\Models\\Voice',
                'tag' => 'upload_voice',
            ]);
    }

    public function down(): void
    {
        if (Schema::hasTable('voices') && ! Schema::hasTable('success_stories')) {
            Schema::rename('voices', 'success_stories');
        }

        DB::table('mediables')
            ->where('mediable_type', 'App\\Models\\Voice')
            ->update([
                'mediable_type' => 'App\\Models\\SuccessStory',
                'tag' => 'upload_successstory',
            ]);
    }
};
