<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Plank\Mediable\Mediable;
use YajTech\Crud\Traits\CrudModel;
use YajTech\Crud\Traits\CrudEventListener;
use Illuminate\Database\Eloquent\SoftDeletes;

class  SuccessStory extends Model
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

    protected $fillable = [ 'extra','card_type','title','student_name','school_name','video_url' ];

    protected $casts = [
        'extra' => 'array'
    ];
}
