<?php

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Plank\Mediable\Mediable;
use YajTech\Crud\Traits\CrudEventListener;
use YajTech\Crud\Traits\CrudModel;

class Setting extends Model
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
                'name' => 'label',
                'label' => 'Label',
                'align' => 'left',
                'type' => 'text',
                'sortable' => true,
            ],
            [
                'name' => 'key',
                'label' => 'Key',
                'align' => 'left',
                'type' => 'text',
                'sortable' => true,
            ],
            [
                'name' => 'group_name',
                'label' => 'Group',
                'align' => 'left',
                'type' => 'text',
                'sortable' => true,
            ],
            [
                'name' => 'type',
                'label' => 'Type',
                'align' => 'left',
                'type' => 'text',
                'sortable' => false,
            ],
            [
                'name' => 'value',
                'label' => 'Value',
                'align' => 'left',
                'type' => 'text',
                'sortable' => false,
            ],
        ];
    }

    public static function getFields(): array
    {
        return [
            [
                'name' => 'label',
                'label' => 'Label',
                'type' => 'text',
                'wrapper' => ['class' => 'col-6'],
                'rules' => ['required' => true],
            ],
            [
                'name' => 'key',
                'label' => 'Key (unique)',
                'type' => 'text',
                'wrapper' => ['class' => 'col-6'],
                'rules' => ['required' => true],
            ],
            [
                'name' => 'group_name',
                'label' => 'Group Name',
                'type' => 'text',
                'wrapper' => ['class' => 'col-6'],
                'rules' => ['required' => true],
            ],
            [
                'name' => 'type',
                'label' => 'Type',
                'type' => 'select',
                'options' => [
                    ['label' => 'Category', 'value' => 'category'],
                    ['label' => 'Text', 'value' => 'text'],
                    ['label' => 'Textarea', 'value' => 'textarea'],
                    ['label' => 'Image', 'value' => 'image'],
                    ['label' => 'Boolean', 'value' => 'boolean'],
                    ['label' => 'Links (repeater)', 'value' => 'links'],
                    ['label' => 'Social Links', 'value' => 'social_links'],
                ],
                'wrapper' => ['class' => 'col-6'],
                'rules' => ['required' => true],
            ],
            [
                'name' => 'parent_id',
                'label' => 'Parent Category',
                'type' => 'select_from_url',
                'wrapper' => ['class' => 'col-6'],
                'attribute' => 'label',
                'url' => 'admin/settings',
                'columns' => ['id', 'label'],
                'rules' => ['nullable'],
            ],
            [
                'name' => 'value',
                'label' => 'Value',
                'type' => 'textarea',
                'wrapper' => ['class' => 'col-12'],
                'rules' => ['nullable'],
            ],
            [
                'name' => 'value_ne',
                'label' => 'Value (Nepali)',
                'type' => 'textarea',
                'wrapper' => ['class' => 'col-12'],
                'rules' => [
                    'nullable',
                ],
            ],
            [
                'name' => 'upload',
                'type' => 'upload',
                'label' => 'Image',
                'field_info' => 'Use the size required by this setting (logo: transparent PNG/SVG, banner: 16:9 e.g. 1920 x 1080 px).',
                'wrapper' => ['class' => 'col-12'],
                'rules' => ['nullable'],
                'limit' => 1,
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
                'name' => 'group_name',
                'column' => 'group_name',
                'type' => 'text',
                'relation' => 'where',
                'dense' => true,
                'label' => 'Group',
                'wrapper' => ['class' => 'col-3'],
            ],
            [
                'name' => 'key',
                'column' => 'key',
                'type' => 'text',
                'relation' => 'like',
                'dense' => true,
                'label' => 'Key',
                'wrapper' => ['class' => 'col-3'],
            ],
            [
                'name' => 'type',
                'column' => 'type',
                'type' => 'text',
                'relation' => 'where',
                'dense' => true,
                'label' => 'Type',
                'wrapper' => ['class' => 'col-3'],
            ],
        ];
    }

    protected $fillable = [
        'parent_id',
        'group_name',
        'key',
        'value', 'value_ne',
        'label',
        'type',
        'options',
        'extra',
        'created_by',
        'updated_by',
    ];

    protected $casts = [
        'options' => 'array',
        'extra' => 'array',
    ];

    protected $appends = ['media_path'];

    public function getMediaPathAttribute()
    {
        if ($this->type !== 'image') {
            return null;
        }

        $media = $this->firstMedia('upload_setting');

        if (!$media) {
            return null;
        }

        $disk = $media->disk;
        if ($disk === 'public' || $disk === 'local') {
            return $media->getUrl();
        }

        return $media->getTemporaryUrl(Carbon::now()->addDays(7));
    }

    public function parent(): BelongsTo
    {
        return $this->belongsTo(Setting::class, 'parent_id');
    }

    public function children(): HasMany
    {
        return $this->hasMany(Setting::class, 'parent_id');
    }

    public function childrenRecursive(): HasMany
    {
        return $this->children()->with('childrenRecursive');
    }
}
