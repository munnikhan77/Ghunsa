<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('voice_category_pivot', function (Blueprint $table) {
            $table->id();

            $table->foreignId('voice_id')
                ->constrained('voices')
                ->cascadeOnDelete();

            $table->foreignId('category_id')
                ->constrained('voice_categories')
                ->cascadeOnDelete();

            $table->timestamps();

            $table->unique(['voice_id', 'category_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('voice_category_pivot');
    }
};
