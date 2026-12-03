<?php

namespace App\Http\Controllers;

use App\Mail\InquiryReceived;
use App\Models\Inquiry;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\Rule;

class InquiryController extends Controller
{
    public function store(Request $request): RedirectResponse
    {
        if ($request->filled('website')) {
            return back()->with('success', 'Vielen Dank. Ihre Anfrage ist eingegangen.');
        }

        $data = $request->validate([
            'service_type' => ['required', Rule::in(['towing', 'breakdown', 'transport'])],
            'requested_time' => ['required', Rule::in(['asap', 'hours', 'today', 'scheduled'])],
            'vehicle_rollable' => ['required', 'boolean'],
            'pickup_location' => ['required', 'string', 'max:255'],
            'destination' => ['nullable', 'string', 'max:255'],
            'vehicle_description' => ['required', 'string', 'max:160'],
            'phone' => ['required', 'string', 'max:32', 'regex:/^(?=(?:\D*\d){7,})[0-9+().\-\s]{7,32}$/'],
            'email' => ['nullable', 'email:rfc', 'max:255'],
            'privacy_notice_acknowledged' => ['accepted'],
            'website' => ['nullable', 'max:0'],
        ], [
            'phone.regex' => 'Bitte geben Sie eine gültige Telefonnummer ein.',
            'privacy_notice_acknowledged.accepted' => 'Bitte bestätigen Sie die Datenschutzhinweise, damit wir Ihre Anfrage bearbeiten können.',
        ]);

        unset($data['privacy_notice_acknowledged'], $data['website']);
        $data['privacy_notice_acknowledged_at'] = now();
        $inquiry = Inquiry::create($data);

        if ($recipient = config('business.inquiry_to')) {
            try {
                Mail::to($recipient)->send(new InquiryReceived($inquiry));
            } catch (\Throwable $exception) {
                Log::error('Inquiry notification could not be delivered.', [
                    'inquiry_id' => $inquiry->id,
                    'exception' => $exception::class,
                ]);
            }
        }

        return back()->with('success', 'Vielen Dank. Ihre Anfrage ist eingegangen.');
    }
}
