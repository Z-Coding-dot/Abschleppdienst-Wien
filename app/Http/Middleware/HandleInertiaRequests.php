<?php

namespace App\Http\Middleware;

use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version($request): ?string
    {
        return parent::version($request);
    }

    public function share($request): array
    {
        return array_merge(parent::share($request), [
            'business' => [
                'name' => config('business.name'),
                'owner' => config('business.owner'),
                'address' => config('business.address'),
                'taxNumber' => config('business.tax_number'),
                'gisaNumber' => config('business.gisa_number'),
                'phone' => config('business.phone'),
                'phoneDisplay' => preg_replace('/^\+/', '00', (string) config('business.phone')),
                'whatsapp' => config('business.whatsapp'),
                'email' => config('business.email'),
                'googleReviewsUrl' => config('business.google_reviews_url'),
                'logo' => config('business.logo'),
            ],
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
            ],
        ]);
    }
}
