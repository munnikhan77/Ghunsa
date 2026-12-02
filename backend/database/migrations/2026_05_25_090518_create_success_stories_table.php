<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     *
     * @return void
     */
    public function up()
    {
        Schema::create("success_stories", function (Blueprint $table) {
            $table->id();

            // Custom fields

            $table->string('card_type')->nullable();
            $table->string('title')->unique();
            $table->tinyInteger('status')->default(1);
            $table->string('student_name')->nullable();
            $table->string('school_name')->nullable();
            $table->string('video_url')->nullable();
            
            
            // Default columns
            $table->json('extra')->nullable();
            $table->softDeletes();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     *
     * @return void
     */
    public function down()
    {
        Schema::dropIfExists('success_stories');
    }
};
