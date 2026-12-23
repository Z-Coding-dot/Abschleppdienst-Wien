<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
@foreach ($pages as $name)
    <url><loc>{{ route($name) }}</loc></url>
@endforeach
</urlset>
