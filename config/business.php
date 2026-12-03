<?php

$logo = null;
$logoCandidates = ['sherzad-logo-transparent.png', 'sherzad-logo.png', 'sherzad-logo.webp', 'sherzad-logo.jpg', 'sherzad-logo.jpeg'];
foreach ($logoCandidates as $filename) {
    $candidate = public_path('images/'.$filename);
    if (is_file($candidate)) {
        $logo = '/images/'.$filename;
        break;
    }
}

return [
    'name' => env('BUSINESS_NAME', 'Sherzad Abschleppdienst Wien'),
    'owner' => env('BUSINESS_OWNER', 'Sultan Ahmad Sherzad'),
    'address' => env('BUSINESS_ADDRESS', 'Neilreichgasse 105/4/2, 1100 Wien, Österreich'),
    'tax_number' => env('BUSINESS_TAX_NUMBER', '03 684/7788'),
    'gisa_number' => env('BUSINESS_GISA_NUMBER', '37785451'),
    'phone' => env('BUSINESS_PHONE'),
    'whatsapp' => env('BUSINESS_WHATSAPP'),
    'email' => env('BUSINESS_EMAIL'),
    'google_reviews_url' => env('BUSINESS_GOOGLE_REVIEWS_URL'),
    'inquiry_to' => env('INQUIRY_TO_EMAIL'),
    'logo' => $logo,
];
