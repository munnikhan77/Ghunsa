<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Plank\Mediable\Mediable;
use YajTech\Crud\Traits\CrudModel;
use YajTech\Crud\Traits\CrudEventListener;
use Illuminate\Database\Eloquent\SoftDeletes;

class  Voice extends Model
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
            'name' => 'categories',
            'label' => 'Categories',
            'align' => 'left',
            'type' => 'text',
            'sortable' => false,
            // The raw relation would land in the cell as a JSON dump, so the
            // list shows the category titles joined into one line instead.
            'formatter' => fn ($categories) => collect($categories)->pluck('title')->implode(', '),
        ],
        [
            'name' => 'card_type',
            'label' => 'Card Type',
            'align' => 'left',
            'type' => 'text',
            'sortable' => true,
            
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
            'name' => 'student_name',
            'label' => 'Student Name',
            'align' => 'left',
            'type' => 'text',
            'sortable' => true,
        ],
        [
            'name' => 'school_name',
            'label' => 'School Name',
            'align' => 'left',
            'type' => 'text',
            'sortable' => true,
        ],
        [
            'name' => 'video_url',
            'label' => 'Video URL',
            'align' => 'left',
            'type' => 'text',
            'sortable' => true,
        ],
    ]
;
    }

    public static function getFields(): array
    {
       return [
        [
            'name' => 'categories',
            'label' => 'Categories',
            'type' => 'select_from_url',
            'wrapper' => [
                'class' => 'col-12',
            ],
            'visible' => 'both',
            'attribute' => 'title',
            'rules' => [
                'required' => true,
            ],
            'multiple' => true,
            'dense' => true,
            'useChips' => true,
            'url' => 'admin/voice-categories',
            'columns' => ['id', 'title'],
        ],
        [
            'name' => 'card_type',
            'label' => 'Card Type',
            'type' => 'text',
            'wrapper' => [
                'class' => 'col-6',
            ],
            'rules' => [
                'required' => false,
            ],
        ],
        [
            'name' => 'card_type_ne',
            'label' => 'Card Type (Nepali)',
            'type' => 'text',
            'wrapper' => [
                'class' => 'col-6',
            ],
            'rules' => [
                    'nullable',
                ],
        ],
        [
            'name' => 'title',
            'label' => 'Title',
            'type' => 'text',
            'wrapper' => [
                'class' => 'col-6',
            ],
            'rules' => [
                'required' => false,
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
            'name' => 'student_name',
            'label' => 'Student Name',
            'type' => 'text',
            'wrapper' => [
                'class' => 'col-6',
            ],
            'rules' => [
                'required' => false,
            ],
        ],
        [
            'name' => 'student_name_ne',
            'label' => 'Student Name (Nepali)',
            'type' => 'text',
            'wrapper' => [
                'class' => 'col-6',
            ],
            'rules' => [
                    'nullable',
                ],
        ],
        [
            'name' => 'school_name',
            'label' => 'School Name',
            'type' => 'text',
            'wrapper' => [
                'class' => 'col-6',
            ],
            'rules' => [
                'required' => false,
            ],
        ],
        [
            'name' => 'school_name_ne',
            'label' => 'School Name (Nepali)',
            'type' => 'text',
            'wrapper' => [
                'class' => 'col-6',
            ],
            'rules' => [
                    'nullable',
                ],
        ],
        [
            'name' => 'video_url',
            'label' => 'Video URL',
            'type' => 'text',
            'wrapper' => [
                'class' => 'col-12',
            ],
            'rules' => [
                'required' => false,
                ],
        ],
        [
            'name' => 'upload',
            'label' => 'Thumbnail',
            'type' => 'upload',
            'field_info' => 'Recommended ratio 4:3 (e.g. 1200 x 900 px). JPG/PNG/WebP.',
            'wrapper' => [
                'class' => 'col-12',
            ],
            'rules' => [
                'required' => false,
                ],
        ]
    ]
;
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
    ]
;
    }

    protected $fillable = [ 'extra','card_type', 'card_type_ne','title', 'title_ne','student_name', 'student_name_ne','school_name', 'school_name_ne','video_url' ];

    protected $casts = [
        'extra' => 'array'
    ];

    public function categories()
    {
        return $this->belongsToMany(
            VoiceCategory::class,
            'voice_category_pivot',
            'voice_id',
            'category_id'
        );
    }

    public function afterCreateProcess()
    {
        $this->categories()->sync(request('categories', []));
    }

    public function afterUpdateProcess()
    {
        $this->categories()->sync(request('categories', []));
    }
}
