<!DOCTYPE html>
<html lang="de-AT">
<head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <meta name="theme-color" content="#151719">
    <meta inertia="description" name="description" content="{{ $page['props']['description'] ?? 'Sherzad Abschleppdienst Wien – Pannenhilfe, Fahrzeugbergung und Autotransport in Wien.' }}">
    <link inertia="canonical" rel="canonical" href="{{ $page['props']['canonical'] ?? url()->current() }}">
    <meta name="robots" content="index, follow">
    <title inertia>{{ $page['props']['pageTitle'] ?? 'Abschleppdienst Wien' }} · Sherzad</title>
    @viteReactRefresh
    @vite('resources/js/app.jsx')
    @inertiaHead
</head>
<body>
    @inertia
</body>
</html>
