<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('page_views', function (Blueprint $table) {
            $table->id();
            $table->string('visitor_hash', 64);
            $table->string('path', 500);
            $table->string('title')->nullable();
            $table->string('referrer', 500)->nullable();
            $table->timestamps();

            $table->index('created_at');
            $table->index('visitor_hash');
            $table->index('path');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('page_views');
    }
};
