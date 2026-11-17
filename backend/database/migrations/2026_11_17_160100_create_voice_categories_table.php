<?php

use App\Models\User;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Voices are grouped into editor-made categories: each one is a row of its
     * own on the homepage and a filter chip on /voices.
     */
    public function up(): void
    {
        Schema::create('voice_categories', function (Blueprint $table) {
            $table->id();

            $table->string('title')->unique();
            $table->string('title_ne')->nullable();
            $table->string('slug')->unique();
            $table->text('short_description')->nullable();
            $table->text('short_description_ne')->nullable();
            // Decides the order of the homepage rows and the filter chips;
            // alphabetical order would put the editor at the mercy of titles.
            $table->integer('sort_order')->default(0);
            $table->tinyInteger('status')->default(1);

            $table->foreignIdFor(User::class, 'created_by')->index()->nullable();
            $table->foreignIdFor(User::class, 'updated_by')->index()->nullable();

            $table->json('extra')->nullable();
            $table->softDeletes();
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('voice_categories');
    }
};
