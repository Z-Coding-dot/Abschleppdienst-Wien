<?php

namespace Tests\Feature;

use Illuminate\Foundation\Testing\RefreshDatabase;
use Tests\TestCase;

class InquirySubmissionTest extends TestCase
{
    use RefreshDatabase;

    public function test_a_valid_inquiry_is_persisted_and_confirmed(): void
    {
        $payload = [
            'service_type' => 'transport',
            'requested_time' => 'scheduled',
            'vehicle_rollable' => '1',
            'pickup_location' => 'Neilreichgasse 105, 1100 Wien',
            'destination' => '1100 Wien',
            'vehicle_description' => 'PKW, Beispielmodell',
            'phone' => '+43 660 1234567',
            'email' => 'kunde@example.at',
            'privacy_notice_acknowledged' => '1',
        ];

        $this->from('/kontakt')->post('/anfrage', $payload)
            ->assertRedirect('/kontakt')
            ->assertSessionHas('success');

        $this->assertDatabaseHas('inquiries', [
            'service_type' => 'transport',
            'pickup_location' => 'Neilreichgasse 105, 1100 Wien',
            'phone' => '+43 660 1234567',
            'email' => 'kunde@example.at',
        ]);
    }

    public function test_invalid_phone_and_missing_privacy_acknowledgement_are_rejected(): void
    {
        $payload = [
            'service_type' => 'towing',
            'requested_time' => 'today',
            'vehicle_rollable' => '0',
            'pickup_location' => 'Wien',
            'vehicle_description' => 'PKW',
            'phone' => 'call me',
        ];

        $this->from('/kontakt')->post('/anfrage', $payload)
            ->assertRedirect('/kontakt')
            ->assertSessionHasErrors(['phone', 'privacy_notice_acknowledged']);

        $this->assertDatabaseCount('inquiries', 0);
    }

    public function test_honeypot_submissions_do_not_create_an_inquiry(): void
    {
        $this->from('/kontakt')->post('/anfrage', ['website' => 'automated submission'])
            ->assertRedirect('/kontakt')
            ->assertSessionHas('success');

        $this->assertDatabaseCount('inquiries', 0);
    }
}
