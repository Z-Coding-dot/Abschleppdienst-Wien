# Project: Sherzad Abschleppdienst Wien

Act as a senior full-stack developer, senior UI/UX designer, software architect, and conversion-focused web designer.

Build a complete, professional, responsive website for **Sherzad Abschleppdienst Wien**, a vehicle towing, roadside assistance, and vehicle transportation business in Vienna, Austria.

This is a straightforward business website, NOT a SaaS application, NOT an invoice-management system, and NOT an admin dashboard.

The primary objective is to generate customer inquiries through:
1. A multi-step quotation request form.
2. Direct WhatsApp contact.
3. Direct telephone calls.

The website should follow the content structure and customer journey of the reference website while having its own distinctive, professional visual identity.

---

## 1. Reference materials

**Main reference website:**
https://transportstefan.at/

**Brand logo:**
Use the attached Sherzad Abschleppdienst Wien logo.

**Business information:**
Use the attached German invoice only as a source for the business identity and verified business information.

Study the reference website carefully before development.

Analyze:
- Navigation and page structure.
- Hero section.
- Main call-to-action buttons.
- Quotation form.
- Form steps and interactions.
- Service sections.
- Trust indicators.
- Customer testimonials.
- Vehicle images.
- Frequently asked questions.
- Contact information.
- Footer.
- Mobile responsiveness.

Document the findings in `docs/reference-analysis.md`.

Preserve the reference's essential content hierarchy and customer journey, but do not copy its branding, logo, exact visual design, or another business's identity.

If a section contains information unavailable for Sherzad, make it configurable or omit it.

## 2. Business identity

Business name:

Sherzad Abschleppdienst Wien

Business owner:

Sultan Ahmad Sherzad

Business address:

Neilreichgasse 105/4/2  
1100 Wien, Österreich

Available business identifiers:

- Steuernummer: 03 684/7788
- GISA-Zahl: 37785451

Business services:

- Abschleppdienst
- Pannenhilfe
- Fahrzeugtransport
- Unfallbergung

Use the attached logo without changing its original design.

The brand identity should communicate reliability, professionalism, automotive expertise, safety, and fast assistance.

Do not invent:
- Telephone numbers.
- WhatsApp numbers.
- Email addresses.
- Google ratings.
- Number of customer reviews.
- Certifications.
- Guaranteed arrival times.
- Service prices.
- Business achievements.

All unavailable information must be configurable.

## 3. Technology stack

### Backend

- PHP 8.1 maximum.
- Laravel 10.x.
- MySQL 8.
- Laravel routing and controllers.
- Eloquent ORM.
- Laravel validation.
- Laravel migrations.
- Laravel Mail for inquiry notifications where configured.

Verify that every Composer dependency supports PHP 8.1.

### Frontend

- React 18.
- TypeScript with strict mode enabled.
- TSX for all React components.
- Inertia.js.
- Tailwind CSS 3.x.
- Framer Motion.
- Vite.
- Lucide React.

Use TypeScript throughout the React application.

Do not write React components in JavaScript or JSX.

All frontend components, hooks, utilities, form schemas, and application-specific frontend logic must use `.ts` or `.tsx`.

Use proper interfaces and types for:
- Form data.
- Form steps.
- Component props.
- Business information.
- API responses.
- Validation errors.
- Application configuration.

Avoid `any` wherever possible.

### Architecture

Everything must exist inside ONE Laravel project.

Expected architecture:

- Laravel backend.
- React frontend inside `resources/js`.
- TypeScript and TSX.
- Tailwind CSS.
- Inertia.js.
- Vite.

Do not create a separate React project.

Do not create a separate backend repository.

Do not use Next.js.

Laravel is the only application root.

## 4. Design direction

Research and use:

UI UX Pro Max:
https://github.com/nextlevelbuilder/ui-ux-pro-max-skill

Awesome Design Systems:
https://github.com/alexpate/awesome-design-systems

Use their applicable design recommendations to establish a professional and consistent design system.

### Visual identity

The design must be distinctive, mature, professional, and appropriate for an Austrian towing company.

Use the supplied logo as the source of visual direction.

Suggested colors:

- Graphite: `#151719`
- Warm off-white: `#F5F4F0`
- Yellow: `#F5BA19`
- Red: `#D51F2A`
- Steel gray: `#8C949C`
- White: `#FFFFFF`

Refine these colors based on the actual logo.

Use:
- Yellow for primary calls to action.
- Dark backgrounds for selected strong visual sections.
- White and warm neutral backgrounds for content.
- Red for restrained brand accents and important emergency-related elements.

### Avoid generic AI-generated design

Absolutely avoid:

- Purple/blue gradients.
- Random gradient backgrounds.
- Excessive glassmorphism.
- Repeated rounded cards everywhere.
- Generic SaaS landing-page layouts.
- Unnecessary decorative shapes.
- Random floating elements.
- Excessive shadows.
- Excessive animations.
- Generic shadcn default styling.

Create an intentionally designed automotive-service website.

### Typography

Choose a professional typography combination.

Suggested:
- Barlow Condensed for headings.
- Inter for body text and interface elements.

Create consistent typography, spacing, and component tokens.

Document the system in `docs/design-system.md`.

## 5. Website structure

Use the actual reference website as the source of the content structure.

The homepage should contain the corresponding sections:

1. Header and navigation.
2. Hero section.
3. Main contact actions.
4. Trust indicators.
5. Multi-step quotation form.
6. Service highlights.
7. Customer testimonials, if genuine data is available.
8. Vehicle recovery / towing images.
9. How the service works.
10. Frequently asked questions.
11. Contact section.
12. Footer.

Preserve the reference's logical order and important content.

Improve the visual presentation, readability, and conversion experience.

Do not add unnecessary pages or application features.

## 6. Hero section

The hero section is one of the most important parts of the website.

It should immediately communicate:

- Sherzad Abschleppdienst Wien.
- Abschleppdienst and Pannenhilfe.
- Fahrzeugtransport.
- Fast and dependable assistance.

Include two prominent actions:

**Jetzt anrufen**

**WhatsApp kontaktieren**

Include a strong, professionally composed towing-related visual using the supplied brand identity.

Use the provided logo appropriately.

The hero should have a strong visual hierarchy, excellent typography, and a clear call to action.

Do not use fabricated business statistics.

## 7. Multi-step quotation form

This is the most important functional feature of the entire website.

Reproduce the interaction concept of the reference website:

**Angebot in 3 Minuten!**

Create an elegant, interactive, four-step form.

It must feel simple, fast, and intuitive.

### Step 1: Problem selection

Heading:

**Welches Problem haben Sie?**

Options:

- Panne / Unfall
- Defektes Auto
- Autotransport

Each option should have a suitable Lucide icon and a clear interactive selected state.

Allow only one selection.

### Step 2: Urgency selection

Heading:

**Wie schnell soll der Abschleppdienst erfolgen?**

Options:

- So schnell wie möglich
- In den nächsten Stunden
- Heute
- Nach Terminvereinbarung

Allow only one selection.

### Step 3: Vehicle condition

Heading:

**Ist das Fahrzeug rollfähig?**

Options:

- Ja
- Nein

Allow only one selection.

### Step 4: Contact and vehicle details

Heading:

**Noch ein paar Infos und wir melden uns bei Ihnen.**

Fields:

- Abholort (required).
- Lieferort (required where applicable).
- Fahrzeug / Automodell.
- Telefonnummer (required).
- E-Mail (optional).
- Nachricht / zusätzliche Informationen (optional).

Use German labels and appropriate placeholders.

Make the form visually consistent with the rest of the website.

### Form interactions

Implement:

- A visible progress indicator.
- Step numbering, such as 1/4, 2/4, 3/4, 4/4.
- Smooth Framer Motion transitions.
- Back and continue buttons.
- Selected option styling.
- Validation before moving to the next step.
- Proper keyboard navigation.
- Mobile-friendly controls.
- A final confirmation state.
- Clear error messages.

Preserve the entered data when users move backward and forward.

Do not reset form data when changing steps.

### Submission

The form must submit to Laravel.

Implement:
- Backend validation.
- Database persistence for inquiries.
- Submission timestamps.
- Secure handling of submitted data.
- CSRF protection.
- Basic spam protection.
- Clear success and error responses.

If email notification is configured, send the inquiry to the configured business email.

Do not pretend a request was sent if the backend submission failed.

After a successful submission, show a professional German confirmation message.

No payment functionality is required.

No invoice generation is required.

No invoice management is required.

## 8. WhatsApp and telephone integration

These are primary conversion features, not decorative buttons.

### WhatsApp

Implement WhatsApp contact using:

`https://wa.me/WHATSAPP_NUMBER`

The number must come from application configuration.

Use a prefilled German message, for example:

"Guten Tag, ich benötige Hilfe mit meinem Fahrzeug. Können Sie mir bitte weiterhelfen?"

Where appropriate, include information from the completed quotation form in the WhatsApp message.

### Telephone

Implement click-to-call using:

`tel:PHONE_NUMBER`

The number must come from application configuration.

Use clear buttons such as:

- Jetzt anrufen
- Soforthilfe anfordern
- Direkt telefonisch kontaktieren

### Mobile experience

On mobile devices, provide a persistent bottom contact bar with:

- Anrufen.
- WhatsApp.

Keep it accessible without obstructing the content or form.

Use recognizable Lucide icons.

If the phone or WhatsApp number has not been configured, do not display broken links or fake contact details.

## 9. Service sections

Present the business services clearly.

Relevant service categories include:

- PKW Abschleppdienst.
- Pannenhilfe.
- Unfallbergung.
- Fahrzeugtransport.
- Motorradtransport, if offered.

Use concise German descriptions.

Each service section should have an appropriate image, heading, short description, and relevant contact action.

Do not create fictional service capabilities.

Use the reference website for content structure, not for another business's unverified claims.

## 10. Trust and testimonials

Include a professional trust section.

Possible content:
- Reliable assistance.
- Professional vehicle handling.
- Direct customer communication.
- Transparent service.
- Vehicle transportation.

Customer testimonials and Google review statistics may only be included if genuine information is supplied or independently verified.

Never copy the reference company's 4.9 rating, 500+ reviews, or Nr. 1 claims and attribute them to Sherzad.

Do not manufacture customer testimonials.

## 11. Contact and legal information

Include the verified business information where appropriate.

Make telephone, WhatsApp, and email configurable.

Provide the necessary footer navigation.

Create appropriate placeholders for:
- Impressum.
- Datenschutz.

Do not invent legal registration details or legal statements.

Ensure the website can accommodate Austrian legal requirements before production deployment.

## 12. Animations

Use Framer Motion selectively.

Implement:
- Smooth form-step transitions.
- Navigation interactions.
- Subtle section entrances.
- Button hover feedback.
- Mobile navigation animation.
- Smooth modal transitions if needed.

Respect `prefers-reduced-motion`.

Keep the website fast.

Avoid unnecessary animation.

## 13. Responsive design

Design mobile-first.

Test at:

- 375px.
- 390px.
- 768px.
- 1024px.
- 1440px.
- 1920px.

Pay special attention to:

- Navigation.
- Hero layout.
- Form usability.
- Contact buttons.
- WhatsApp access.
- Telephone access.
- Image scaling.
- Typography.
- Footer layout.

The website must look intentionally designed at every viewport size.

No horizontal overflow or overlapping elements.

## 14. Code organization

Use a clean Laravel + React + TypeScript structure.

Suggested frontend organization:

`resources/js/`

- `Components/`
- `Layouts/`
- `Pages/`
- `Components/Form/`
- `Components/Sections/`
- `Components/Navigation/`
- `Hooks/`
- `Types/`
- `Lib/`

Suggested backend organization:

- `app/Models/`
- `app/Http/Controllers/`
- `app/Http/Requests/`
- `database/migrations/`
- `routes/`
- `resources/views/`

Keep the project appropriately sized.

Do not overengineer a simple business website.

Do not create unnecessary abstractions.

Keep components reusable where it makes sense.

Use strict TypeScript.

## 15. Testing

Verify:

- PHP 8.1 compatibility.
- Composer dependencies.
- NPM dependencies.
- TypeScript compilation.
- Production frontend build.
- Laravel migrations.
- Form validation.
- Form submission.
- Database persistence.
- WhatsApp URL generation.
- Telephone links.
- Mobile navigation.
- Responsive layouts.
- Browser console errors.

Add meaningful Laravel feature tests for the quotation form.

Do not claim successful testing unless it has actually been performed.

## 16. Documentation

Provide:

- `README.md`
- `docs/reference-analysis.md`
- `docs/design-system.md`
- `docs/architecture.md`
- `.env.example`

Document installation, environment configuration, database setup, development, and production build commands.

## 17. Final requirements

The finished product must be:

- A simple, professional business website.
- Faithful to the reference's information architecture.
- Branded for Sherzad Abschleppdienst Wien.
- Built using Laravel 10 and PHP 8.1.
- Built using React 18 and TypeScript.
- Styled using Tailwind CSS.
- Animated using Framer Motion.
- Fully responsive.
- Equipped with a functional four-step quotation form.
- Integrated with WhatsApp.
- Integrated with click-to-call.
- Fast, accessible, and maintainable.

### Strict exclusions

Do NOT build:

- Invoice creation.
- Invoice management.
- PDF invoice generation.
- Accounting functionality.
- Customer dashboards.
- Admin dashboards.
- Payment systems.
- Complex CRM functionality.
- Unnecessary CRUD modules.
- Separate frontend and backend projects.

Keep the application focused on its actual purpose: presenting Sherzad Abschleppdienst Wien professionally and converting visitors into customers through the quotation form, WhatsApp, and telephone.

**Final objective: Build a distinctive, high-quality towing service website that looks professionally designed, works flawlessly on mobile and desktop, and makes contacting Sherzad as easy as possible.**