<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Plank\Mediable\Mediable;
use YajTech\Crud\Traits\CrudModel;
use YajTech\Crud\Traits\CrudEventListener;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

class Gallery extends Model
{
    use HasFactory, CrudModel, SoftDeletes, CrudEventListener, Mediable;

    protected $table = 'galleries';

    public const COVER_TAG = 'upload_gallery_cover';

    public const PHOTOS_TAG = 'upload_gallery';

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($gallery) {
            $gallery->slug = Str::slug($gallery->title);
        });

        static::updating(function ($gallery) {
            $gallery->slug = Str::slug($gallery->title);
        });
    }

    public static function getColumns(): array
    {
        return [
            [
                'name' => 'sn',
                'label' => 'SN',
                'align' => 'left',
                'type' => 'text',
                'sortable' => false,
            ],
            [
                'name' => 'title',
                'label' => 'Album Title',
                'align' => 'left',
                'type' => 'text',
                'sortable' => true,
            ],
            [
                'name' => 'title_ne',
                'label' => 'Album Title (Nepali)',
                'align' => 'left',
                'type' => 'text',
                'sortable' => true,
            ],
            [
                'name' => 'description',
                'label' => 'Description',
                'align' => 'left',
                'type' => 'text',
                'sortable' => false,
            ],
            [
                'name' => 'event_date',
                'label' => 'Date',
                'align' => 'left',
                'type' => 'text',
                'sortable' => true,
            ],
            [
                'name' => 'status',
                'label' => 'Status',
                'align' => 'center',
                'type' => 'badge',
                'sortable' => true,
            ],
        ];
    }

    public static function getFields(): array
    {
        return [
            [
                'name' => 'title',
                'label' => 'Album Title',
                'type' => 'text',
                'wrapper' => [
                    'class' => 'col-6',
                ],
                'rules' => [
                    'required' => true,
                ],
            ],
            [
                'name' => 'title_ne',
                'label' => 'Album Title (Nepali)',
                'type' => 'text',
                'wrapper' => [
                    'class' => 'col-6',
                ],
                'rules' => [
                    'nullable',
                ],
            ],
            [
                'name' => 'event_date',
                'label' => 'Date',
                'type' => 'date',
                'wrapper' => [
                    'class' => 'col-6',
                ],
                'rules' => [
                    'nullable',
                    'date',
                ],
            ],
            [
                'name' => 'description',
                'label' => 'Description',
                'type' => 'textarea',
                'wrapper' => [
                    'class' => 'col-12',
                ],
                'rules' => [
                    'nullable',
                    'string',
                ],
            ],
            [
                'name' => 'description_ne',
                'label' => 'Description (Nepali)',
                'type' => 'textarea',
                'wrapper' => [
                    'class' => 'col-12',
                ],
                'rules' => [
                    'nullable',
                    'string',
                ],
            ],
            [
                'name' => 'upload',
                'type' => 'upload',
                'label' => 'Cover Image',
                'field_info' => 'Recommended ratio 16:10 (e.g. 1600 x 1000 px). JPG/PNG/WebP.',
                'tag' => self::COVER_TAG,
                'wrapper' => [
                    'class' => 'col-12',
                ],
                'rules' => [
                    'nullable',
                ],
            ],
            [
                'name' => 'upload_multiple',
                'type' => 'upload_multiple',
                'label' => 'Photos',
                'field_info' => 'Recommended ratio 16:10 or 3:2 landscape (e.g. 1600 x 1000 px). JPG/PNG/WebP.',
                'tag' => self::PHOTOS_TAG,
                'wrapper' => [
                    'class' => 'col-12',
                ],
                'rules' => [
                    'nullable',
                ],
            ],
            [
                'name'       => 'status',
                'label'      => 'Status',
                'type'     => 'switch',
                'true_value' => 1,
                'false_value' => 0,
                'wrapper'    => ['class' => 'col-6'],
                'visible'    => 'both',
                'rules'      => [
                    'boolean',
                ],
                'show_label' => true,
            ],
            [
                'name' => 'seo_title',
                'label' => 'SEO Title',
                'type' => 'text',
                'wrapper' => [
                    'class' => 'col-12',
                ],
                'rules' => ['nullable', 'string'],
            ],
            [
                'name' => 'seo_description',
                'label' => 'SEO Description',
                'type' => 'textarea',
                'wrapper' => [
                    'class' => 'col-12',
                ],
                'rules' => ['nullable', 'string'],
            ],
            [
                'name' => 'seo_keywords',
                'label' => 'SEO Keywords',
                'type' => 'slot',
                'wrapper' => [
                    'class' => 'col-12'
                ],
                'rules' => [
                    'array',
                    'nullable'
                ]
            ],
        ];
    }

    public static function getTableMetas(): array
    {
        return [
            'add_button' => true,
            'refresh_button' => true,
            'export_button' => true,
            'filter_button' => true,
        ];
    }

    public static function getFilters(): array
    {
        return [];
    }

    protected $fillable = ['extra', 'title', 'title_ne', 'description', 'description_ne', 'event_date', 'status', 'seo_title', 'seo_description', 'seo_keywords'];

    protected $casts = [
        'extra' => 'array',
        'seo_keywords' => 'array',
        'event_date' => 'date',
    ];
}
