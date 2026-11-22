<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\SoftDeletes;
use Plank\Mediable\Mediable;
use YajTech\Crud\Traits\CrudEventListener;
use YajTech\Crud\Traits\CrudModel;

class Founder extends Model
{
    use HasFactory, CrudModel, SoftDeletes, CrudEventListener, Mediable;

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
                'name' => 'name',
                'label' => 'Name',
                'align' => 'left',
                'type' => 'text',
                'sortable' => true,
            ],
            [
                'name' => 'name_ne',
                'label' => 'Name (Nepali)',
                'align' => 'left',
                'type' => 'text',
                'sortable' => true,
            ],
            [
                'name' => 'designation',
                'label' => 'Designation',
                'align' => 'left',
                'type' => 'text',
                'sortable' => true,
            ],
            [
                'name' => 'section_title',
                'label' => 'Section Title',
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
                'name' => 'name',
                'label' => 'Name',
                'type' => 'text',
                'wrapper' => ['class' => 'col-6'],
                'rules' => ['required', 'string'],
            ],
            [
                'name' => 'name_ne',
                'label' => 'Name (Nepali)',
                'type' => 'text',
                'wrapper' => ['class' => 'col-6'],
                'rules' => ['nullable', 'string'],
            ],
            [
                'name' => 'designation',
                'label' => 'Designation',
                'type' => 'text',
                'wrapper' => ['class' => 'col-6'],
                'rules' => ['nullable', 'string'],
            ],
            [
                'name' => 'designation_ne',
                'label' => 'Designation (Nepali)',
                'type' => 'text',
                'wrapper' => ['class' => 'col-6'],
                'rules' => ['nullable', 'string'],
            ],
            [
                'name' => 'section_title',
                'label' => 'Section Title',
                'type' => 'text',
                'wrapper' => ['class' => 'col-6'],
                'rules' => ['nullable', 'string'],
            ],
            [
                'name' => 'section_title_ne',
                'label' => 'Section Title (Nepali)',
                'type' => 'text',
                'wrapper' => ['class' => 'col-6'],
                'rules' => ['nullable', 'string'],
            ],
            [
                'name' => 'quote',
                'label' => 'Quote / Description',
                'type' => 'textarea',
                'wrapper' => ['class' => 'col-12'],
                'rules' => ['nullable', 'string'],
            ],
            [
                'name' => 'quote_ne',
                'label' => 'Quote / Description (Nepali)',
                'type' => 'textarea',
                'wrapper' => ['class' => 'col-12'],
                'rules' => ['nullable', 'string'],
            ],
            [
                'name' => 'link',
                'label' => 'Link',
                'type' => 'text',
                'wrapper' => ['class' => 'col-6'],
                'rules' => ['nullable', 'string'],
            ],
            [
                'name' => 'sort_order',
                'label' => 'Order',
                'type' => 'text',
                'wrapper' => ['class' => 'col-6'],
                'rules' => ['nullable', 'integer'],
            ],
            [
                'name' => 'status',
                'label' => 'Status',
                'type' => 'switch',
                'true_value' => 1,
                'false_value' => 0,
                'wrapper' => ['class' => 'col-6'],
                'visible' => 'both',
                'rules' => ['boolean'],
                'show_label' => true,
            ],
            [
                'name' => 'upload',
                'label' => 'Photo',
                'type' => 'upload',
                'field_info' => 'Recommended ratio 4:5 portrait (e.g. 800 x 1000 px). JPG/PNG/WebP, keep face centered.',
                'wrapper' => ['class' => 'col-12'],
                'rules' => ['nullable'],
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
                'wrapper' => ['class' => 'col-3'],
            ],
        ];
    }

    protected $fillable = [
        'extra',
        'name',
        'name_ne',
        'designation',
        'designation_ne',
        'section_title',
        'section_title_ne',
        'quote',
        'quote_ne',
        'link',
        'sort_order',
        'status',
    ];

    protected $casts = [
        'extra' => 'array',
    ];
}
