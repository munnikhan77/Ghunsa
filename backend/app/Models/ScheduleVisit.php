<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use YajTech\Crud\Traits\CrudModel;
use YajTech\Crud\Traits\CrudEventListener;
use Illuminate\Database\Eloquent\SoftDeletes;

class  ScheduleVisit extends Model
{
    use HasFactory, CrudModel, SoftDeletes, CrudEventListener;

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
        'name' => 'full_name',
        'label' => 'Full Name',
        'align' => 'left',
        'type' => 'text',
        'sortable' => false,
        ],
       [
        'name' => 'phone_number',
        'label' => 'Phone Number',
        'align' => 'left',
        'type' => 'text',
        'sortable' => false,
        ],
       [
        'name' => 'position',
        'label' => 'Position',
        'align' => 'left',
        'type' => 'text',
        'sortable' => false,
        ],
       [
        'name' => 'description',
        'label' => 'Description',
        'align' => 'left',
        'type' => 'text',
        'sortable' => false,
        ],
       [
        'name' => 'district',
        'label' => 'District',
        'align' => 'left',
        'type' => 'text',
        'sortable' => false,
        ],
       [
        'name' => 'municipality',
        'label' => 'Municipality',
        'align' => 'left',
        'type' => 'text',
        'sortable' => false,
        ],
        [
            'name' => 'visit_date',
            'label' => 'Visit Date',
            'align' => 'left',
            'type' => 'text',
            'sortable' => false,
        ]
       

    ]
;
    }

    public static function getFields(): array
    {
       return [
        [
            'name' => 'full_name',
            'label' => 'Full Name',
            'type' => 'text',
            'wrapper' => [
                'class' => 'col-6',
            ],
            'rules' => [
                'required' => true,
            ],  
        ],
        [
            'name' => 'phone_number',
            'label' => 'Phone Number',
            'type' => 'text',
            'wrapper' => [
                'class' => 'col-6',
            ],
            'rules' => [
                'required' => true,
            ],
        ],
        [
          'name' => 'position',
          'label' => 'Position',
          'type' => 'text',
          'wrapper' => [
              'class' => 'col-6',
          ],
          'rules' => [
              'required' => true,
          ],
      ],
      [
        'name' => 'status',
        'label' => 'Status',
        'type' => 'text',
        'wrapper' => [
            'class' => 'col-6', 
        ],
        'rules' => [
            'required' => true,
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
        ],
    ],
    [
        'name' => 'district',
        'label' => 'District',
        'type' => 'text',
        'wrapper' => [
            'class' => 'col-6',
        ],
        'rules' => [
            'required' => true,
        ],
    ],
    [
        'name' => 'municipality',
        'label' => 'Municipality',
        'type' => 'text',
        'wrapper' => [
            'class' => 'col-6',
        ],
        'rules' => [
            'required' => true,
        ],
    ],
    [
        'name' => 'visit_date',
        'label' => 'Visit Date',
        'type' => 'datetime-local',
        'wrapper' => [
            'class' => 'col-6',
        ],
        'rules' => [
            'required' => true,
        ],
    ]
       ];
    }

    public static function getTableMetas(): array
    {
       return [
             'add_button' => false,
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

    protected $fillable = [ 'extra' , 'full_name', 'phone_number', 'position', 'status', 'description', 'district', 'municipality', 'visit_date' ];

    protected $casts = [
        'extra' => 'array'
    ];
}
