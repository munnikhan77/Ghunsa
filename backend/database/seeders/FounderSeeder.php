<?php

namespace Database\Seeders;

use App\Models\Founder;
use Illuminate\Database\Seeder;
use Plank\Mediable\Facades\MediaUploader;

/**
 * Carries the founder copy that used to be hardcoded in the Nuxt components
 * (HomeFounder.vue and pages/about/index.vue) into the database, so the live
 * site keeps rendering the same content once it starts reading the API.
 *
 * Safe to re-run: it matches on the founder's name and only fills in what is
 * missing, so an editor's later changes are never overwritten.
 */
class FounderSeeder extends Seeder
{
    public function run(): void
    {
        // The about page carried the English copy and the home page the Nepali
        // one, for the same person. They become the two language columns.
        $quoteEn = "Ghunsa Foundation was established under the leadership of Ms. Yangzom Sherpa. The organization was inspired by her personal experiences growing up in remote areas of Nepal. She deeply understands the challenges students face due to the lack of access to education, proper guidance, and basic healthcare services. Based on these experiences and insights, she founded the Ghunsa Foundation with the goal of supporting students from rural and underprivileged communities.";

        $quoteNe = "घुन्सा फाउन्डेसन सुश्री याङ्जोम शेर्पाको नेतृत्वमा स्थापना गरिएको हो। नेपालका दुर्गम क्षेत्रमा हुर्किँदा उहाँले भोग्नुपरेका व्यक्तिगत अनुभवहरूबाट प्रेरित भएर यस संस्थाको सुरुवात गरिएको हो।\n\nउहाँले शिक्षा, उचित मार्गदर्शन तथा आधारभूत स्वास्थ्य सेवामा पहुँच नहुँदा विद्यार्थीहरूले सामना गर्ने कठिनाइहरू राम्ररी बुझ्नुभएको छ। यही अनुभव र बुझाइका आधारमा उहाँले ग्रामीण तथा पिछडिएका समुदायका विद्यार्थीहरूलाई सहयोग गर्ने उद्देश्यले घुन्सा फाउन्डेसनको स्थापना गर्नुभएको हो।";

        $founder = Founder::withTrashed()->firstOrCreate(
            ['name' => 'Yangzom Sherpa (गुरु आमा)'],
            [
                'designation' => 'Founder & Board Chair',
                'section_title' => 'A vision from experience',
                'quote' => $quoteEn,
                'sort_order' => 1,
                'status' => 1,
            ]
        );

        // Without these the Nepali site falls back to English for the name,
        // the designation and the section heading - only the quote was
        // translated. Blank columns only, so editor changes survive a re-run.
        $this->fillBlanks($founder, self::nepaliCopy($quoteNe));

        $this->attachPhoto($founder);
    }

    /**
     * Nepali copy for the seeded founder. The section heading matches the
     * fallback in the site's content/ne/home.ts so both sources read alike.
     *
     * @return array<string, string>
     */
    public static function nepaliCopy(string $quoteNe): array
    {
        return [
            'name_ne' => 'याङ्जोम शेर्पा (गुरु आमा)',
            'designation_ne' => 'संस्थापक तथा सञ्चालक समिति अध्यक्ष',
            'section_title_ne' => 'अनुभवबाट जन्मेको सपना',
            'quote_ne' => $quoteNe,
        ];
    }

    /**
     * @param  array<string, string>  $columns
     */
    private function fillBlanks(Founder $founder, array $columns): void
    {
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

    /**
     * Pull the bundled Nuxt asset into the media library once.
     *
     * The path is resolved relative to the backend so it also works when the
     * repos sit side by side under a different parent folder.
     */
    private function attachPhoto(Founder $founder): void
    {
        if ($founder->firstMedia('upload_founder')) {
            return;
        }

        $source = base_path('../ghunsa-foundation-nuxt/assets/img/about/Yangzom.png');

        if (! is_file($source)) {
            $this->command?->warn("Founder photo not found at {$source} — upload it from the admin instead.");

            return;
        }

        $media = MediaUploader::fromSource($source)
            ->toDestination(config('filesystems.default'), now()->format('Y/n/j').'/media')
            ->useFilename('yangzom-sherpa')
            ->makePublic()
            ->upload();

        $media->forceFill(['caption' => $media->filename])->save();

        $founder->syncMedia($media, 'upload_founder');
    }
}
