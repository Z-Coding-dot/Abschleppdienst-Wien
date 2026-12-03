# Architecture

## Application shape

One Laravel 10 application owns the public routes, validation, persistence, configuration, and security controls. React pages live in `resources/js` and are rendered through Inertia. Vite builds frontend assets inside this Laravel root; there is no separate frontend or API project.

## Public routes

- `/` — homepage with brand introduction, towing/roadside/transport service overview, inquiry flow, process, FAQs, and contact action.
- `/abschleppdienst` — towing and breakdown service page.
- `/autotransport` — vehicle transport page.
- `/kontakt` — contact details from configuration and inquiry form.
- `/impressum` — Sherzad business details supplied by the project, with any additional legally required fields configured before launch.
- `/datenschutz` — current data-flow summary for inquiry submissions, requiring business/legal review before launch.
- `POST /anfrage` — validates and persists an inquiry. CSRF protection and throttling apply.

The page families follow the supplied website reference. Do not copy that website's business identity, telephone number, reviews, ratings, response-time or pricing promises, images, or legal text.

## Lead flow and data

The reference has a progressive inquiry form. A single `inquiries` table stores problem/service category, requested timing, vehicle rollability, pickup and destination, vehicle description, caller telephone, optional email, and processing timestamps. The server validates the allowed choice values and field lengths. The form has a honeypot and the route is throttled. No customer-facing directory or public read endpoint is provided.

Inquiry persistence is the source of truth for submission. Email notification may be configured with `INQUIRY_TO_EMAIL`; the app must not pretend a message was emailed when mail delivery is not configured. Retention and privacy wording require business review before production.

## Business configuration

Contact phone and email remain configurable because the supplied materials contain neither. Business name, provider name, address, Steuernummer, and GISA-Zahl are sourced from `skills/requirements.md`. Avoid publishing invoice-recipient or invoice-example details on the public site. The supplied tax notice is example invoice wording, not assumed legal copy for the site.

## Security and operations

- Laravel CSRF protection for forms; validated POST endpoint and request throttling.
- Server-side validation and Eloquent persistence; escaped output through React/Inertia data handling.
- Honeypot field as basic spam friction; add a configurable CAPTCHA only if abuse warrants it.
- No admin area or customer login is included because the reference does not establish one.
- Keep secrets out of source control. Use environment configuration for database, mail, and contact details.

## Framework support constraint

The original brief specifically requires Laravel 10 and PHP 8.1 compatibility. Laravel 10's upstream security support ended on 4 February 2025. Composer policy differs by version: one Composer environment installed 10.50.5, while the newer Composer used during review blocked it because of security advisories. Do not disable that advisory protection. Review and upgrade the framework/PHP target before production deployment.

