<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Inquiry extends Model
{
    protected $fillable = [
        'service_type',
        'requested_time',
        'vehicle_rollable',
        'pickup_location',
        'destination',
        'vehicle_description',
        'phone',
        'email',
        'privacy_notice_acknowledged_at',
    ];

    protected $casts = [
        'vehicle_rollable' => 'boolean',
        'privacy_notice_acknowledged_at' => 'datetime',
    ];
}
