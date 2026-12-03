<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('inquiries', function (Blueprint $table) {
            $table->id();
            $table->string('service_type', 40);
            $table->string('requested_time', 40);
            $table->boolean('vehicle_rollable');
            $table->string('pickup_location', 255);
            $table->string('destination', 255)->nullable();
            $table->string('vehicle_description', 160);
            $table->string('phone', 32);
            $table->string('email')->nullable();
            $table->timestamp('privacy_notice_acknowledged_at');
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('inquiries');
    }
};
