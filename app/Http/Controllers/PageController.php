<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class PageController extends Controller
{
    public function home(): Response
    {
        return Inertia::render('Home', ['pageTitle' => 'Abschleppdienst & Fahrzeugtransport in Wien']);
    }

    public function towing(): Response
    {
        return Inertia::render('Services', ['pageTitle' => 'Abschleppdienst & Pannenhilfe']);
    }

    public function transport(): Response
    {
        return Inertia::render('Transport', ['pageTitle' => 'Fahrzeugtransport']);
    }

    public function contact(): Response
    {
        return Inertia::render('Contact', ['pageTitle' => 'Kontakt & Anfrage']);
    }

    public function imprint(): Response
    {
        return Inertia::render('Imprint', ['pageTitle' => 'Impressum']);
    }

    public function privacy(): Response
    {
        return Inertia::render('Privacy', ['pageTitle' => 'Datenschutzhinweise']);
    }
}
