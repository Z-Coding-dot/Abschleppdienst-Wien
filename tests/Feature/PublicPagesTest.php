<?php

namespace Tests\Feature;

use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PublicPagesTest extends TestCase
{
    public function test_layout_renders_without_seo_props(): void
    {
        $this->withoutVite();
        $this->view('app', ['page' => ['component' => 'Home', 'props' => []]])
            ->assertSee('name="description" content="Sherzad Abschleppdienst Wien', false)
            ->assertSee('rel="canonical" href="'.url()->current().'"', false)
            ->assertSee('Abschleppdienst Wien · Sherzad');
    }

    public function test_public_pages_render_the_expected_inertia_pages(): void
    {
        $pages = [
            '/' => 'Home',
            '/abschleppdienst' => 'Services',
            '/autotransport' => 'Transport',
            '/kontakt' => 'Contact',
            '/impressum' => 'Imprint',
            '/datenschutz' => 'Privacy',
        ];

        $sitemap = $this->get('/sitemap.xml')->assertOk();
        $this->assertCount(count($pages), simplexml_load_string($sitemap->getContent())->url);
        foreach ($pages as $uri => $component) {
            $sitemap->assertSee('<loc>'.url($uri).'</loc>', false);
            $this->get($uri)
                ->assertOk()
                ->assertSee('rel="canonical" href="'.url($uri).'"', false)
                ->assertInertia(fn (Assert $page) => $page->component($component)
                    ->has('description')->where('canonical', url($uri)));
        }
    }
}
