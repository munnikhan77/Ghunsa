<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Plank\Mediable\Mediable;
use YajTech\Crud\Traits\CrudModel;
use YajTech\Crud\Traits\CrudEventListener;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Support\Str;

class  Blog extends Model
{
    use HasFactory, CrudModel, SoftDeletes, CrudEventListener, Mediable;

    protected static function boot()
    {
        parent::boot();

        static::creating(function ($blog) {
            $blog->slug = Str::slug($blog->title);
            if (empty($blog->published_at)) {
                $blog->published_at = now()->toDateString();
            }
        });

        static::updating(function ($blog) {
            $blog->slug = Str::slug($blog->title);
            if (empty($blog->published_at)) {
                $blog->published_at = now()->toDateString();
            }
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
                'name' => 'description',
                'label' => 'Description',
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
            [
                'name' => 'published_at',
                'label' => 'Publish At',
                'align' => 'left',
                'type' => 'text',
                'sortable' => true,
                'formatter' => fn ($value) => $value ? \Carbon\Carbon::parse($value)->format('M d, Y') : null,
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
                'name' => 'description',
                'label' => 'Description',
                'type' => 'tiptap_editor',
                'wrapper' => [
                    'class' => 'col-12',
                ],
                'rules' => [
                    'required' => true,
                ],
            ],
            [
                'name' => 'description_ne',
                'label' => 'Description (Nepali)',
                'type' => 'tiptap_editor',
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
            [
                'name' => 'categories',
                'label' => 'Categories',
                'type' => 'select_from_url',
                'wrapper' => [
                    'class' => 'col-6',
                ],
                'visible' => 'both',
                'attribute' => 'title',
                'rules' => [
                    'required' => true,
                ],
                'multiple' => true,
                 'dense' => true,
                  'useChips' => true,
                'url' => 'admin/blog-categories',
                'columns' => ['id', 'title'],
            ],
            [
                'name' => 'published_at',
                'label' => 'Publish At',
                'type' => 'date',
                'wrapper' => [
                    'class' => 'col-6',
                ],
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

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function createdBy()
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    protected $fillable = ['extra', 'title', 'title_ne', 'slug', 'short_description', 'short_description_ne', 'description', 'description_ne', 'seo_title', 'seo_description', 'seo_keywords', 'created_by', 'updated_by', 'status', 'published_at'];

    protected $casts = [
        'extra' => 'array',
        'seo_keywords' => 'array',
        'published_at' => 'date',
    ];

    public function setPublishedAtAttribute($value): void
    {
        $this->attributes['published_at'] = empty($value) ? now()->toDateString() : $value;
    }

    public function categories()
    {
        return $this->belongsToMany(
            BlogCategory::class,
            'blog_category_pivot',
            'blog_id',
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
