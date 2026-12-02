<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Founder / board member entries behind the "Know About Our Founder"
     * section. The section used to be hardcoded in the Nuxt components, so
     * every text that lived there becomes a column here.
     *
     * Each `_ne` sibling is nullable on purpose: an editor may publish the
     * English copy only, and the site falls back to English when the Nepali
     * value is blank (see the frontend's `useLocalized` composable).
     */
    public function up()
    {
        Schema::create('founders', function (Blueprint $table) {
            $table->id();

            $table->string('name');
            $table->string('name_ne')->nullable();
            $table->string('designation')->nullable();
            $table->string('designation_ne')->nullable();
            $table->string('section_title')->nullable();
            $table->string('section_title_ne')->nullable();
            $table->text('quote')->nullable();
            $table->text('quote_ne')->nullable();
            $table->string('link')->nullable();
            $table->integer('sort_order')->default(0);
            $table->tinyInteger('status')->default(1);

            // Default columns
            $table->json('extra')->nullable();
            $table->softDeletes();
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('founders');
    }
};
