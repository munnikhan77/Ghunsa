<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;
use Plank\Mediable\Mediable;
use YajTech\Crud\Traits\CrudEventListener;
use YajTech\Crud\Traits\CrudModel;

/**
 * A group of voices: one row on the homepage, one filter chip on /voices.
 */
class VoiceCategory extends Model
{
    use HasFactory, CrudModel, SoftDeletes, CrudEventListener, Mediable;

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($category) {
            $category->slug = Str::slug($category->title);
        });

        static::updating(function ($category) {
            $category->slug = Str::slug($category->title);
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
                'label' => 'Title',
                'align' => 'left',
                'type' => 'text',
                'sortable' => true,
            ],
            [
                'name' => 'title_ne',
                'label' => 'Title (Nepali)',
                'align' => 'left',
                'type' => 'text',
                'sortable' => true,
            ],
            [
                'name' => 'sort_order',
                'label' => 'Order',
                'align' => 'center',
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
                'label' => 'Title',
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
                'label' => 'Title (Nepali)',
                'type' => 'text',
                'wrapper' => [
                    'class' => 'col-6',
                ],
                'rules' => [
                    'nullable',
                ],
            ],
            [
                'name' => 'short_description',
                'label' => 'Short Description',
                'type' => 'textarea',
                'wrapper' => [
                    'class' => 'col-12',
                ],
                'rules' => [
                    'nullable',
                ],
            ],
            [
                'name' => 'short_description_ne',
                'label' => 'Short Description (Nepali)',
                'type' => 'textarea',
                'wrapper' => [
                    'class' => 'col-12',
                ],
                'rules' => [
                    'nullable',
                ],
            ],
            [
                'name' => 'sort_order',
                'label' => 'Order (smaller shows first)',
                'type' => 'number',
                'wrapper' => [
                    'class' => 'col-6',
                ],
                'rules' => [
                    'nullable',
                ],
            ],
            [
                'name' => 'status',
                'label' => 'Status',
                'type' => 'toggle',
                'wrapper' => [
                    'class' => 'col-6',
                ],
                'default' => 1,
                'rules' => [
                    'nullable',
                ],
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
        return [
            [
                'name' => '',
                'column' => '',
                'type' => 'text',
                'relation' => 'where',
                'dense' => true,
                'label' => '',
                'wrapper' => [
                    'class' => 'col-3',
                ],
            ],
        ];
    }

    protected $fillable = [
        'extra',
        'title',
        'title_ne',
        'slug',
        'short_description',
        'short_description_ne',
        'sort_order',
        'status',
    ];

    protected $casts = [
        'extra' => 'array',
    ];

    public function voices()
    {
        return $this->belongsToMany(
            Voice::class,
            'voice_category_pivot',
            'category_id',
            'voice_id'
        );
    }
}
