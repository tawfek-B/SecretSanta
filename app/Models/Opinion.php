<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Opinion extends Model
{
    //
    protected $fillable = [
        'user_id',
        'reviewed_user_id',
        'review',
        'rating',
    ];

    protected $appends = [
        'user_name',
    ];

    protected function casts(): array
    {
        return [
            'user_id' => 'integer',
            'reviewed_user_id' => 'integer',
            'review' => 'string',
            'rating' => 'integer',
        ];
    }

    public function getUserAttribute()
    {
        return $this->belongsTo(User::class, 'reviewed_user_id');
    }

    public function getUserNameAttribute()
    {
        return $this->getUserAttribute()->first()->nickname;
    }
}
