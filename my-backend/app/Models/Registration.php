<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Registration extends Model
{
    protected $fillable = [
        'registration_reference',
        'name',
        'date_of_birth',
        'email',
        'phone_number',
        'gender',
        'denomination',
        'batch',
        'year',
        'stream',
        'ppa',
        'local_government_deployed_to',
        'state_of_origin',
        'course_of_study',
        'residential_address',
        'additional_information',
    ];

    protected function casts(): array
    {
        return [
            'date_of_birth' => 'date:Y-m-d',
            'year' => 'integer',
        ];
    }
}
