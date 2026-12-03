<h1>Neue Serviceanfrage</h1>
<dl>
    <dt>Leistung</dt><dd>{{ $inquiry->service_type }}</dd>
    <dt>Gewünschter Zeitpunkt</dt><dd>{{ $inquiry->requested_time }}</dd>
    <dt>Fahrzeug rollfähig</dt><dd>{{ $inquiry->vehicle_rollable ? 'Ja' : 'Nein' }}</dd>
    <dt>Abholort</dt><dd>{{ $inquiry->pickup_location }}</dd>
    <dt>Zielort</dt><dd>{{ $inquiry->destination ?: 'Nicht angegeben' }}</dd>
    <dt>Fahrzeug</dt><dd>{{ $inquiry->vehicle_description }}</dd>
    <dt>Telefon</dt><dd>{{ $inquiry->phone }}</dd>
    <dt>E-Mail</dt><dd>{{ $inquiry->email ?: 'Nicht angegeben' }}</dd>
</dl>
