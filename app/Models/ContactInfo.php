<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class ContactInfo extends Model
{
    protected $fillable = [
        'email',
        'phone',
        'linkedin',
        'github',
        'instagram',
        'stackoverflow',
        'profile_picture_url',
    ];

    public static function getInstance()
    {
        return static::firstOrCreate(['id' => 1]);
    }
}
