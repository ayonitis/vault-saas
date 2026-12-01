# Vault Brand Guidelines

Initial identity for the Vault project management and team collaboration product.

## Brand foundation

| Element | Direction |
| --- | --- |
| Brand name | Vault |
| Category | Project management and team collaboration |
| Audience | Startups and small businesses |
| Positioning | One workspace for projects, tasks, and teams |
| Personality | Bold, modern, professional, and approachable |
| Brand qualities | Organization, clarity, confidence, and forward momentum |

**Primary tagline**

One workspace. Every project. Your entire team.

**Supporting message**

A clearer way to organize projects, people, and progress.

Use the tagline where Vault needs a short introduction. Use the supporting message when there is room to explain the benefit. Write the name as **Vault** in prose and interface copy. The **VAULT** lettering belongs to the logo artwork. See the [product brief](PRODUCT_BRIEF.md) for the broader product positioning, audience, and scope.

### Voice

Use plain, direct language about what teams can do. Prefer specific nouns such as project, task, owner, and due date. Use active verbs for actions and sentence case for headings, buttons, and labels. Give instructions calmly and concisely. For example, use “Assign an owner” and “Review project progress.”

## Logo

Two stacked chevrons form a geometric V. Their shared centerline and repeated diagonals suggest an organized set of work layers moving in one direction. The lower chevron reinforces the V while the open gap keeps the layers distinct at small sizes. The uppercase wordmark uses custom outlined geometry with broad strokes and angular terminals that echo the symbol.

| Asset | Use |
| --- | --- |
| [vault-logo.svg](../public/brand/vault-logo.svg) | Default horizontal lockup in charcoal on off-white or white surfaces |
| [vault-symbol.svg](../public/brand/vault-symbol.svg) | Charcoal symbol on light backgrounds where the full name already appears or space is constrained |
| [vault-logo-light.svg](../public/brand/vault-logo-light.svg) | Horizontal lockup with a lime symbol and white wordmark on either approved dark surface |

- Keep a clear area around the visible logo equal to at least one quarter of the symbol’s visible height. The SVG canvas includes some padding. Measure from the artwork when checking clear space.
- Start at 112 CSS px wide for the horizontal lockup and 16 CSS px square for the symbol. Prefer 24 px or larger for the symbol where space allows.
- Keep the native aspect ratio and class of background for each variant. Use a solid, quiet surface behind the artwork. Preserve the spacing between the symbol and wordmark.
- Use the supplied paths. Keep them flat and avoid stretching, rotation, shadows, outlines, or gradients.
- Give a standalone logo image the alternative text “Vault.” When an adjacent label already names Vault, use an empty alternative text. Give a logo-only home link an accessible name such as “Vault home.”

## Color

| Token | Hex | Semantic role |
| --- | --- | --- |
| Primary charcoal | #171916 | Primary text and icons on light surfaces, dark header, dark CTA text, light-surface focus outline |
| Secondary dark | #211D19 | Secondary dark surface, dark-on-light filled-control hover, pressed fills on light surfaces |
| Main background | #F7F7F2 | Page canvas and quiet sections |
| White surface | #FFFFFF | Raised panels, tables, and text or icons on dark surfaces |
| Muted lime | #B8D96A | Primary brand action, selected-state fill, progress, and focus outlines on dark surfaces |
| Secondary text | #6C7067 | Supporting copy, metadata, and control boundaries on light surfaces |
| Soft border | #E9EAE2 | Decorative separators and subtle edges on light surfaces |

### Interaction and contrast

- Use charcoal text and icons on lime. Keep lime for primary actions and meaningful emphasis. As a standalone icon, text color, or control boundary on white or off-white, lime has insufficient contrast.
- On light surfaces, give a lime control a charcoal outline where its shape needs to be discernible. For hover, use a secondary-dark fill with white text. For pressed states, use charcoal with white text. On dark surfaces, keep lime or white control edges when needed for contrast. Use white fill and charcoal text for primary hover, and off-white fill and charcoal text for pressed.
- Use a visible 2 px focus outline with a 2 px offset. Use charcoal on light surfaces and lime on dark surfaces. Keep the outline visible independently of hover and selected states.
- Communicate status and selection with text, icons, or shape as well as color. Convey selected states programmatically in interactive components. Give essential input boundaries the secondary-text color on light surfaces. Reserve soft borders for decorative separation.
- Use white for copy on dark surfaces. Secondary text on charcoal reaches about 3.50:1 and is unsuitable for normal text. Use text and control treatments that meet WCAG AA contrast targets, including 4.5:1 for normal text and 3:1 for large text and essential control boundaries.

| Example pairing | Contrast |
| --- | --- |
| Charcoal on off-white | 16.46:1 |
| Secondary text on off-white | 4.71:1 |
| Secondary text on white | 5.06:1 |
| Charcoal on lime | 11.10:1 |
| White on charcoal | 17.69:1 |
| White on secondary dark | 16.74:1 |

## Typography

Use **Space Grotesk** for headings and prominent brand text. Use **Inter** for body copy and interface elements. Use a system sans-serif fallback for both. The supplied wordmark is outlined and has no font dependency.

Sizes below are in CSS pixels, written as size / line height. Use equivalent rem values in implementation so browser font preferences are respected.

| Role | Desktop | Tablet | Mobile | Family and weight |
| --- | --- | --- | --- | --- |
| Hero heading | 64 / 68 | 52 / 56 | 40 / 44 | Space Grotesk 700 |
| Page heading | 40 / 48 | 36 / 44 | 32 / 40 | Space Grotesk 700 |
| Section heading | 28 / 36 | 26 / 34 | 24 / 32 | Space Grotesk 600 |
| Body | 16 / 24 | 16 / 24 | 16 / 24 | Inter 400 |
| Supporting text | 14 / 20 | 14 / 20 | 14 / 20 | Inter 400 |
| Buttons and labels | 14 / 20 | 14 / 20 | 14 / 20 | Inter 600 |

Allow headings to wrap naturally and use restrained tracking for display sizes. Keep body copy readable at roughly 45–70 characters per line where space permits. Use tabular figures when comparing dates, counts, or metrics in columns.

## Layout and visual principles

- Let typography establish the hierarchy. Give each view one clear title and make the primary action easy to locate.
- Use a 4 px base spacing unit. Start with 8–12 px inside closely related controls, 16–24 px inside content groups, and 32–64 px between major groups. Align content to shared edges.
- Use cards when a surface has a distinct purpose. Start with 6–8 px radii for controls and 8–12 px for panels. Use hairline borders and reserve subtle shadows for elements that need visible elevation.
- Pair a warm, light canvas with charcoal brand elements and selective lime accents. Keep content surfaces flat and stable. Avoid glass effects, decorative gradients, excessive rounding, generic motif grids, and clutter.
- On desktop, use available width to show related content side by side. On tablet, reflow columns before they become cramped. On mobile, stack content in reading order and keep controls comfortably tappable.
- Use brief transitions for feedback and honor reduced-motion preferences. Avoid looping decoration and movement that delays access to content.

## Decisions for later

Dark-theme product tokens beyond the brand lockup, semantic colors for statuses such as errors and warnings, and platform-specific app icons are deferred until their interface requirements are defined.
