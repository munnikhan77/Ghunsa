<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Plank\Mediable\Mediable;
use YajTech\Crud\Traits\CrudModel;
use YajTech\Crud\Traits\CrudEventListener;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

class  BlogCategory extends Model
{
    use HasFactory, CrudModel, SoftDeletes, CrudEventListener, Mediable;

     protected static function boot()
{
    parent::boot();

    static::creating(function ($blog) {
        $blog->slug = Str::slug($blog->title);
    });

    static::updating(function ($blog) {
        $blog->slug = Str::slug($blog->title);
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
                'name' => 'short_description',
                'label' => 'Short Description',
                'align' => 'left',
                'type' => 'text',
                'sortable' => false,
            ],
            [
                'name' => 'status',
                'label' => 'Status',
                'align' => 'center',
                'type' => 'badge',
                'sortable' => true,
            ],
    ]
;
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
                    'required' => true,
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
                'name' => 'upload',
                'type' => 'upload',
                'label' => 'Image',
                'field_info' => 'Recommended ratio 16:9 (e.g. 1600 x 900 px). JPG/PNG/WebP.',
                'wrapper' => [
                    'class' => 'col-12'
                ],
                'rules' => [
                    'nullable'
                ],
                'limit' => 3,
            ],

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

    protected $fillable = [ 'extra' , 'title', 'title_ne', 'short_description', 'short_description_ne', 'status' ];

    protected $casts = [
        'extra' => 'array'
    ];

    public function blogs()
{
    return $this->belongsToMany(
        Blog::class,
        'blog_category_pivot',
        'category_id',
        'blog_id'
    );
}

}
