<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Nepali siblings for every translatable column the public site renders.
     *
     * The English column keeps its original name so existing rows, slugs and
     * admin reads keep working untouched; each `_ne` column is nullable because
     * an editor may publish English only, and the site falls back to English
     * whenever the Nepali value is blank (see the frontend's `useLocalized`).
     *
     * Slugs are deliberately NOT duplicated: a single URL per record keeps
     * links shareable between the two languages.
     */
    public function up()
    {
        Schema::table('blogs', function (Blueprint $table) {
            $table->string('title_ne')->nullable()->after('title');
            $table->text('short_description_ne')->nullable()->after('short_description');
            $table->longText('description_ne')->nullable()->after('description');
        });

        Schema::table('blog_categories', function (Blueprint $table) {
            $table->string('title_ne')->nullable()->after('title');
            $table->text('short_description_ne')->nullable()->after('short_description');
        });

        Schema::table('events', function (Blueprint $table) {
            $table->string('title_ne')->nullable()->after('title');
            $table->text('short_description_ne')->nullable()->after('short_description');
            $table->longText('description_ne')->nullable()->after('description');
        });

        Schema::table('projects', function (Blueprint $table) {
            $table->string('title_ne')->nullable()->after('title');
            $table->text('short_description_ne')->nullable()->after('short_description');
            $table->longText('description_ne')->nullable()->after('description');
        });

        Schema::table('success_stories', function (Blueprint $table) {
            $table->string('title_ne')->nullable()->after('title');
            $table->string('student_name_ne')->nullable()->after('student_name');
            $table->string('school_name_ne')->nullable()->after('school_name');
            $table->string('card_type_ne')->nullable()->after('card_type');
        });

        // Settings are key/value, so one extra column serves every text
        // setting (hero title, address, …) instead of a parallel `_ne` key.
        Schema::table('settings', function (Blueprint $table) {
            $table->longText('value_ne')->nullable()->after('value');
        });
    }

    public function down()
    {
        Schema::table('blogs', function (Blueprint $table) {
            $table->dropColumn(['title_ne', 'short_description_ne', 'description_ne']);
        });

        Schema::table('blog_categories', function (Blueprint $table) {
            $table->dropColumn(['title_ne', 'short_description_ne']);
        });

        Schema::table('events', function (Blueprint $table) {
            $table->dropColumn(['title_ne', 'short_description_ne', 'description_ne']);
        });

        Schema::table('projects', function (Blueprint $table) {
            $table->dropColumn(['title_ne', 'short_description_ne', 'description_ne']);
        });

        Schema::table('success_stories', function (Blueprint $table) {
            $table->dropColumn(['title_ne', 'student_name_ne', 'school_name_ne', 'card_type_ne']);
        });

        Schema::table('settings', function (Blueprint $table) {
            $table->dropColumn('value_ne');
        });
    }
};
