<?php

use App\Models\Founder;
use Illuminate\Database\Migrations\Migration;

return new class extends Migration
{
    /**
     * The founder seeder translated the quote but not the name, designation or
     * section heading, so the Nepali site fell back to English for those three
     * lines. Fills them in on installs that were already seeded.
     *
     * Blank columns only: anything an editor has already written stays.
     */
    public function up(): void
    {
        $founder = Founder::withTrashed()
            ->where('name', 'Yangzom Sherpa (गुरु आमा)')
            ->first();

        if (!$founder) {
            return;
        }

        $columns = [
            'name_ne' => 'याङ्जोम शेर्पा (गुरु आमा)',
            'designation_ne' => 'संस्थापक तथा सञ्चालक समिति अध्यक्ष',
            'section_title_ne' => 'अनुभवबाट जन्मेको सपना',
        ];

        $dirty = false;

        foreach ($columns as $column => $value) {
            if (blank($founder->{$column})) {
                $founder->{$column} = $value;
                $dirty = true;
            }
        }

        if ($dirty) {
            $founder->save();
        }
    }

    public function down(): void
    {
        // Content backfill only - nothing to roll back.
    }
};
