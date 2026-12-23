<?php

namespace App\Http\Controllers;

use Inertia\Inertia;
use Inertia\Response;

class PageController extends Controller
{
    public function home(): Response
    {
        return $this->page('Home', 'Abschleppdienst Wien & Pannenhilfe', 'Autopanne in Wien? Sherzad bietet Pannenhilfe, Unfallbergung und Autotransport in allen 23 Wiener Bezirken. Jetzt anrufen oder online anfragen.');
    }

    public function towing(): Response
    {
        return $this->page('Services', 'Pannenhilfe & Fahrzeugbergung in Wien', 'Auto in Wien abschleppen lassen? Nennen Sie uns Standort und Fahrzeugzustand für eine Einschätzung zu Anfahrt, Bergung und Kosten.');
    }

    public function transport(): Response
    {
        return $this->page('Transport', 'Autotransport Wien', 'Fahrzeugtransport in Wien planen. Teilen Sie Sherzad Abholort, Ziel, Fahrzeugtyp und Wunschtermin für Ihren Autotransport mit.');
    }

    public function contact(): Response
    {
        return $this->page('Contact', 'Direktkontakt & Anfrage', 'Sherzad Abschleppdienst Wien telefonisch erreichen oder eine Anfrage für Pannenhilfe, Abschleppservice oder Autotransport senden.');
    }

    public function imprint(): Response
    {
        return $this->page('Imprint', 'Impressum', 'Inhaber, Anschrift und Kontaktdaten von Sherzad Abschleppdienst Wien.');
    }

    public function privacy(): Response
    {
        return $this->page('Privacy', 'Datenschutzhinweise', 'Informationen zur Verarbeitung Ihrer Daten bei einer Anfrage an Sherzad Abschleppdienst Wien.');
    }

    private function page(string $component, string $pageTitle, string $description): Response
    {
        return Inertia::render($component, [
            'pageTitle' => $pageTitle,
            'description' => $description,
            'canonical' => url()->current(),
        ]);
    }
}
