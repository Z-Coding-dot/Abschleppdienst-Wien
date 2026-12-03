# Sherzad Abschleppdienst Wien

A Laravel 10, Inertia, and React application for the public towing and vehicle-transport website. The page structure follows the supplied `transportstefan.at` reference; business facts and claims are restricted to Sherzad information supplied in this project.

## Requirements

- PHP 8.1.x with required Laravel extensions.
- Composer 2.
- MySQL 8 or a compatible database.
- Node.js and npm.

Composer dependencies are constrained to support PHP 8.1. Do not add a package whose minimum PHP version is above 8.1.

### Framework support status

Laravel 10 is pinned because the original brief requires it, but upstream security support ended on 4 February 2025 ([Laravel support policy](https://laravel.com/framework/docs/10.x/releases)). Composer versions/policies can differ: the Composer run supplied with this project installed Laravel 10.50.5, while the newer Composer used during review blocks it due to advisories. An install that succeeds does not remove that support and security risk; do not disable advisory protection to force resolution. Review and upgrade the framework/PHP target before production deployment.

## Setup

```sh
composer install
copy .env.example .env
php artisan key:generate
```

On macOS/Linux, use `cp .env.example .env` instead of `copy`.

After copying `.env`, run the commands as shown. The original install reached package discovery but failed because the Laravel scaffold referenced Sanctum even though Sanctum is not a project dependency. That unused config and migration have now been removed; rerun `composer install` to complete its scripts.

Set database credentials and the configurable business contact values in `.env`. Create the configured database first (the default name is `sherzad_abschleppdienst`):

```sql
CREATE DATABASE sherzad_abschleppdienst
  CHARACTER SET utf8mb4
  COLLATE utf8mb4_unicode_ci;
```

Use the exact database name from `.env` (`sherzad_abschleppdienst` by default), then run:

```sh
php artisan migrate --seed
npm install
```

## Development

Run the Laravel server and Vite in separate terminals:

```sh
php artisan serve
npm run dev
```

## Production build

```sh
npm run build
php artisan config:cache
php artisan route:cache
php artisan view:cache
```

## Tests

```sh
composer validate --strict
composer audit
npm audit
php artisan test
```

## Reference and content notes

See [reference analysis](docs/reference-analysis.md), [design system](docs/design-system.md), and [architecture](docs/architecture.md). The reference company's reviews, ratings, contact details, guarantees, legal information, and photographs are not Sherzad facts and must not be copied. The supplied invoice is example business-document data; invoice management is not part of the public-site workflow unless separately confirmed. The site uses the transparent-background logo at `public/images/sherzad-logo-transparent.png` and the supplied vehicle photos in its hero and service cards.

## Configuration before launch

- Set real Sherzad phone and WhatsApp numbers in `.env`; the persistent contact dock only shows configured actions.
- Enter the WhatsApp number in international format using digits only (country code included, no `+`).
- Set a verified Google Business Profile URL before showing the review link section; add review cards only from genuine customer feedback.
- Set mail transport and an inquiry recipient to receive lead notifications.
- Keep the original logo asset unchanged.
- Review legal and privacy pages with the business before publishing.
- Configure production database, HTTPS, mail delivery, backups, and Laravel cache/session settings.

