<?php

namespace Tests\Feature;

use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PublicPagesTest extends TestCase
{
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

        foreach ($pages as $uri => $component) {
            $this->get($uri)
                ->assertOk()
                ->assertInertia(fn (Assert $page) => $page->component($component));
        }
    }
}
