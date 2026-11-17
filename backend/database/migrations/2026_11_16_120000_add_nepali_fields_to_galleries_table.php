<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Nepali siblings for the gallery's translatable text.
     *
     * The base column stays English so existing rows and reads keep working;
     * the `_ne` column is nullable because an album may be published in
     * English only, in which case the site falls back to English.
     */
    public function up()
    {
        Schema::table('galleries', function (Blueprint $table) {
            $table->string('title_ne')->nullable()->after('title');
            $table->text('description_ne')->nullable()->after('description');
        });
    }

    public function down()
    {
        Schema::table('galleries', function (Blueprint $table) {
            $table->dropColumn(['title_ne', 'description_ne']);
        });
    }
};
