# Design system

## Source and intent

This system is tailored to Sherzad Abschleppdienst Wien, using the supplied logo image and the verified business categories in `skills/requirements.md`. The site reference, [transportstefan.at](https://transportstefan.at/), informed the information architecture and lead-generation pattern, not Sherzad-specific claims or brand styling.

UI UX Pro Max was inspected for product-specific system generation and has an official Codex CLI installer. Its README instructs agents not to install machine software without asking the human, so it was not installed here. The applicable design guidance was used: make the system fit the brand and interaction needs. [Awesome Design Systems](https://github.com/alexpate/awesome-design-systems) was reviewed as a catalog emphasizing component behavior, voice and tone, and reusable documentation alongside visual styles.

## Brand character

Direct, capable, and calm under pressure. Use short German-language labels and clear next actions. The visual identity should evoke vehicle recovery and Vienna without relying on generic gradients, decorative blobs, emoji, or unsupported trust claims.

## Color tokens

The visible logo uses black, yellow, white, and red. These initial values follow the requirements' proposed palette and must be checked against the original logo file before final tuning.

| Token | Value | Use |
| --- | --- | --- |
| Graphite | `#151719` | Main dark surface and text |
| Warm paper | `#F5F4F0` | Primary light canvas |
| Safety yellow | `#F5BA19` | Main action, selected states, small emphasis |
| Rescue red | `#D51F2A` | Sparse urgent accents |
| Steel | `#8C949C` | Secondary text and quiet rules |
| White | `#FFFFFF` | Clean contrast surfaces and reverse text |

Do not put long copy over busy logo artwork. Check WCAG contrast for each foreground/background pairing. Yellow is not suitable for small white text.

## Typography

- **Display:** Barlow Condensed, bold weights for strong service headlines and short labels.
- **Body/UI:** Inter, regular and medium weights for readable copy, navigation, and forms.
- Use tabular numerals for invoice values and other aligned amounts if an invoice view is later confirmed as in scope.
- Keep headings compact and sentence case except for short utility labels; avoid long all-caps paragraphs.

## Layout rules

- Use a clear page grid and generous whitespace, with purposeful asymmetry in the hero and service photography.
- Give the hero one primary action and one secondary contact path. Keep phone/contact configuration empty until the business supplies real values.
- Separate content sections through spacing, background changes, and thin rules. Avoid turning every section into a rounded card.
- Use the supplied Sherzad vehicle photographs in the hero and service cards. Keep them unaltered; use dark overlays only to maintain readable text.
- Keep review, rating, response-time, price, and coverage claims out until Sherzad supplies verified information.

## Components and behavior

- **Header:** semantic navigation, visible active page, keyboard-operable mobile menu, clear inquiry action. Do not display a fabricated phone number.
- **Buttons:** one high-contrast primary style (graphite with yellow action accent or yellow surface with graphite text), one restrained secondary style, visible focus ring, clear disabled/submitting state.
- **Inquiry form:** a short, progressive multi-step flow based on the reference. Label each step, expose progress to assistive technology, allow back/edit, validate on the server, preserve entered values on validation errors, and provide a clear confirmation/error state. Keep phone required and email optional as in the reference pattern; collect only fields necessary to respond to the towing/transport request.
- **FAQ:** use native disclosure semantics or an accessible accordion with keyboard support and expanded state announced.
- **Footer:** business details and legal links must come from confirmed Sherzad configuration, not the reference company's imprint.

## Responsive and accessibility rules

- Design narrow screens as a deliberate one-column composition with reachable controls and no horizontal overflow.
- Preserve readable line lengths and comfortable tap targets; keep the primary contact action reachable without covering page content.
- Use semantic landmarks, explicit form labels, keyboard access, visible focus, appropriate alt text, and reduced-motion support.
- Verify 375, 390, 768, 1024, 1440, and 1920 px once the interface is implemented.

