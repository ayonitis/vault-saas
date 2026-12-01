# Vault UI Design System

Use this reference for Vault’s public site and project-management MVP. The [product brief](PRODUCT_BRIEF.md) defines scope, and the [brand guidelines](BRAND_GUIDELINES.md) define identity. Lead with clear type, aligned content, and one primary action per decision. Use warm light surfaces, a charcoal brand header, measured whitespace, and selective lime. Reserve panels for meaningful groupings. Keep surfaces flat and avoid glass effects, decorative gradients, heavy shadows, and ornamental animation.

## Design tokens

Use semantic names in component specs so a theme can change values without changing component meaning. Hex values in the brand table are approved. New color values and the dark product palette are proposals.

### Brand colors

| Token | Value | Role |
| --- | --- | --- |
| brand.charcoal | #171916 | Primary ink and dark brand header |
| brand.dark | #211D19 | Secondary dark surface |
| brand.paper | #F7F7F2 | Warm light canvas |
| brand.white | #FFFFFF | Light panel and dark-surface ink |
| brand.lime | #B8D96A | Primary action, purposeful selection, progress |
| brand.muted | #6C7067 | Secondary light-surface ink and control boundary |
| brand.border | #E9EAE2 | Decorative light-surface divider |

Use the [charcoal lockup](../public/brand/vault-logo.svg) on light surfaces, the [reversed lockup](../public/brand/vault-logo-light.svg) on dark brand surfaces, and the [symbol](../public/brand/vault-symbol.svg) on light surfaces when space is tight or the name appears adjacent. Use at least 112 px for lockups and 16 px for the symbol, with 24 px preferred. Maintain clear space of one quarter of the visible symbol height.

### Theme roles

| Role | Light | Dark foundation | Usage |
| --- | --- | --- | --- |
| surface.canvas | #F7F7F2 | #171916 | Page and app backgrounds |
| surface.panel | #FFFFFF | #211D19 | Panels, tables, forms |
| surface.raised | #FFFFFF | #2B2D27 | Floating panels and overlays |
| surface.hover | #E9EAE2 | #34372F | Quiet hover or pressed feedback |
| surface.pressed | #E9EAE2 | #34372F | Quiet press with a stronger edge or inset cue |
| surface.disabled | #E9EAE2 | #2B2D27 | Inactive controls |
| text.primary | #171916 | #FFFFFF | Headings, labels, values |
| text.secondary | #6C7067 | #BEC2B5 | Explanations and metadata |
| border.subtle | #E9EAE2 | #41443C | Decorative dividers only |
| border.control | #6C7067 | #8B9182 | Essential control boundaries |
| action.primary / on-primary | #B8D96A / #171916 | #B8D96A / #171916 | Default primary action |
| action.primary-hover / on-hover | #211D19 / #FFFFFF | #FFFFFF / #171916 | Primary hover |
| action.primary-pressed / on-pressed | #171916 / #FFFFFF | #F7F7F2 / #171916 | Primary press |
| focus.ring | #171916 | #B8D96A | Focus on the surrounding surface |

Use dark foundations as a proposal for future product theming. The existing brand header can use its approved dark colors. Apply dark status fills and elevated surfaces only once a full dark interface is in scope. On light surfaces, pair lime with charcoal ink and add a charcoal outline when the control edge carries meaning. On light hover or disabled fills, use primary ink for readable content. On dark hover fills, use primary ink and retain any necessary control outline.

### Semantic status colors

Each cell contains **foreground / background**. Use the foreground for text and semantic icons, and for form error boundaries. Use the background for a compact badge or an inline message. Pair with a visible label, and add an icon where fast recognition matters. Keep ordinary workflow labels such as “To do” and “In progress” neutral by default.

| Status | Light | Dark foundation | Example |
| --- | --- | --- | --- |
| success | #275638 / #EAF3EA | #B9E4C1 / #23362A | Changes saved |
| warning | #65440F / #FBF0D8 | #F3D08E / #392D1D | Deadline approaching |
| danger | #842E30 / #F9E9E7 | #F4B8B6 / #442828 | Save failed or destructive action |
| information | #325366 / #EAF1F3 | #BBDCE5 / #25363D | Access or workspace notice |

For a solid destructive button, reverse the light danger pair, using #842E30 as the fill and #FFFFFF as the label. Use #6F2426 on hover and #591D1F on press. These action shades are proposed. Use the same solid treatment on dark with a #F4B8B6 edge so the control is distinguishable from its surroundings.

### Type

Sizes are size / line height in CSS px at the default browser size. Specify type in rem for implementation. Use system sans-serif fallbacks. Keep body measures around 45–70 characters where space permits. Use tabular numerals for comparable values. Keep labels in sentence case.

| Token | Desktop | Tablet | Mobile | Family / weight |
| --- | --- | --- | --- | --- |
| type.hero | 64 / 68 | 52 / 56 | 40 / 44 | Space Grotesk / 700 |
| type.page | 40 / 48 | 36 / 44 | 32 / 40 | Space Grotesk / 700 |
| type.section | 28 / 36 | 26 / 34 | 24 / 32 | Space Grotesk / 600 |
| type.body | 16 / 24 | 16 / 24 | 16 / 24 | Inter / 400 |
| type.support | 14 / 20 | 14 / 20 | 14 / 20 | Inter / 400 |
| type.label | 14 / 20 | 14 / 20 | 14 / 20 | Inter / 600 |

### Space, size, radius, and elevation

| Token | Value | Use |
| --- | --- | --- |
| space.1–8 | 4, 8, 12, 16, 20, 24, 28, 32 px | Consecutive steps for internal spacing and alignment |
| space.10 / .12 / .16 / .20 / .24 | 40 / 48 / 64 / 80 / 96 px | Section spacing and layout rhythm |
| size.control-compact / default / large | 32 / 40 / 48 px minimum height | Dense desktop tooling, regular controls, primary marketing actions |
| size.touch | 44 × 44 px minimum hit area | Vault touch default, including icon controls |
| size.icon / icon-emphasis | 16 / 20 px | Standard Lucide icon and icon for emphasis |
| radius.small / control / panel / overlay | 4 / 8 / 12 / 12 px | Badge or small detail, controls, cards, dialogs |
| radius.circle | 50% | Circular avatars and radio indicators |
| border.width / border.emphasis | 1 / 2 px | Normal edge and emphasis marker |
| shadow.none | none | Standard surfaces |
| shadow.raised | 0 2px 8px rgba(23,25,22,0.08) | Menus, popovers |
| shadow.dialog | 0 12px 32px rgba(23,25,22,0.16) | Modal panel on light surfaces |
| overlay.scrim | rgba(23,25,22,0.56) | Background dimming during modal interaction |
| focus.width / focus.offset | 2 / 2 px | Visible keyboard focus outline |
| motion.feedback / motion.overlay | 120 / 180 ms ease-out | Color changes and brief overlay fades |

Choose a single elevation cue where possible. Use a discernible edge on dark overlays. For reduced motion, remove decorative movement and use immediate feedback or a static progress indicator with a text status.

### Layout dimensions

| Token | Value | Usage |
| --- | --- | --- |
| viewport.mobile | Below 768 px | Single-column layouts and compact navigation |
| viewport.tablet | 768–1023 px | Two columns where content fits and sidebar disclosure |
| viewport.desktop | 1024 px and up | Persistent sidebar and multi-column layout |
| layout.gutter | 16 / 24 / 32 px | Mobile / tablet / desktop outer inset |
| layout.marketing / app | 1200 / 1440 px maximum | Content widths inside page gutters |
| layout.form / auth | 640 / 440 px maximum | Readable forms and centered auth shells |
| layout.sidebar / sidebar-drawer | 240 / 280 px | Desktop sidebar and mobile/tablet drawer, capped by available width |
| layout.header | 56 / 64 px minimum | Mobile / tablet and desktop |
| layout.dialog / dialog-wide | 480 / 640 px maximum | Confirmation or short form / wider content |

Use minimum heights so content can grow. Treat breakpoints as layout defaults and allow content-driven wrapping. Keep the page itself free of horizontal scrolling.

## Component specifications

The shared interaction defaults apply whenever a component is interactive. **Hover** provides pointer feedback through a surface change. **Focus** uses the independent focus outline and remains visible above sticky UI. **Active** means pressed during activation. **Selected** means a persistent state and requires a visible cue and matching semantic state. Disabled controls use the disabled surface, suppress activation, and retain a readable label when visible. Explain unavailable actions nearby if the reason matters. During loading, reserve the component’s space, expose a text status, and prevent duplicate submissions. Passive components retain their default treatment.

### Buttons

Use buttons for actions and links for navigation. Default to one primary action per task area. Use 40 px height, 16 px horizontal padding, an 8 px radius, and label typography. Compact toolbar controls may use 32 px on desktop with sufficient space around targets. Use 48 px for the primary marketing action and at least 44 px hit areas on touch.

| Variant | Default | Hover | Pressed |
| --- | --- | --- | --- |
| Primary | Lime fill, charcoal label, charcoal edge on light where needed | Theme primary hover pair | Theme primary pressed pair |
| Secondary | Panel fill, primary text, control border | Hover surface and primary text | Pressed surface and stronger edge |
| Tertiary | Transparent with primary text | Hover surface | Pressed surface and inset edge |
| Destructive | Solid danger fill and white label | Darker danger hover fill | Darkest danger press fill |

Use shared focus and disabled treatments. Put a spinner or static busy cue beside a verb such as “Saving” and keep button width stable. Give icon-only buttons an accessible name. Stack actions on narrow screens in reading order, keeping adjacent choices easy to distinguish.

### Text inputs, textareas, selects, and search

Use a visible label above each 40 px control and reserve a line below for help or error text when layout stability matters. Use panel fill, control border, 8 px radius, 12 px internal padding, and 16 px input text. Textareas start at 96 px and grow vertically. Prefer native selects for short single-choice lists. For search, use a 16 px search icon and a labeled clear action where useful. Placeholder text offers a hint. On hover strengthen the edge, on focus apply the shared ring, and on invalid show a danger edge and inline message linked to the field. Preserve entered values during errors and distinguish read-only fields from disabled ones. A search request can report loading beside its results and leave the query editable. Stack fields on mobile and keep labels and errors next to their fields.

### Checkboxes, radios, and switches

Use a checkbox for independent choices, radios for one option in a group, and a switch for an immediately applied binary setting. Use an 18 px checkbox or radio indicator and a 36 × 20 px switch track, with a 44 px minimum touch row. Use a control border for the unchecked state and a marked or filled indicator for selection. Switches change thumb position as well as color. Use hover on the label row and the shared ring around the focused target. Keep pressed feedback distinct from the selected indicator. Support mixed checkboxes only for partial group selection. Use a group legend where applicable. While an immediate setting saves, retain a readable name and communicate progress or failure. Keep long labels wrapping within the same hit area.

### Navigation bars and sidebars

Use a charcoal brand bar on public pages with the reversed lockup. App navigation can use a light panel, 40 px rows, 16 px icons, and 8 px icon gaps. Use grouped links where needed. Current pages use a visible edge or underline together with text emphasis and aria-current. A quiet surface marks hover or press. Use links for available destinations and place explanations of unavailable sections near relevant controls. Keep the desktop sidebar persistent. On tablet and mobile use a labeled disclosure or drawer. Expose its open state and restore focus on dismissal. If the drawer is modal, apply modal focus rules. Maintain navigation and route context across layouts.

### Page headers and breadcrumbs

Use one page title, optional short context, and a primary action. Align actions with the title on wide layouts. On mobile let the title wrap, then put actions below it. Use label-sized breadcrumb links and mark the current location with aria-current if it is included. Keep separators hidden from assistive technology and use underline or a quiet surface on hover. When space is tight, keep the nearest ancestor link and page title available. Keep page headings visible when the content below is loading.

### Cards and summary panels

Use a panel for a distinct group or one metric with context. Apply the panel surface, a subtle 1 px border, 12 px radius, and 24 px padding on desktop or 16 px on mobile. Summary panels show a label and value, adding a comparison only when it has a clear baseline. Passive cards have no hover treatment. An interactive card uses a named link with hover, pressed, and focus feedback. Keep independent controls outside a card-spanning link. During loading retain an identifiable heading and reserve approximate content height. Reflow groups rather than shrinking type.

### Tables and data lists

Use a semantic table when relationships between columns matter and a list for flexible records. Start with 44 px rows and a 40 px header. Use supporting text for metadata, subtle separators, and right-aligned comparable numbers. Row hover supports scanning. Selected rows use a visible checkbox or other explicit indicator. Sortable headers expose the sort direction and keyboard focus. Use a row action or title link as the activation target. Keep headers available and communicate busy state when updating data. Preserve column headers when scrolling horizontally and keep focus visible. On narrow screens show key fields first, offer an accessible details location for hidden information, or put the table in a labeled horizontal scroll region when comparison requires all columns.

### Status badges and labels

Use neutral workflow labels by default and a semantic pair for a meaningful outcome or exception. Use 14 / 20 label type, a 4 px radius, and 2 px vertical and 8 px horizontal padding when a background aids scanning. Keep text visible and let it wrap or reflow outside dense columns. Use a button with the shared states if a label acts as a filter. Keep passive labels visually static.

### Avatars and team member indicators

Use an image or initials at 24, 32, or 40 px for dense rows, standard member UI, and profiles. Use a neutral fallback with charcoal ink on light surfaces and light ink on dark. Pair with a name when identifying an owner matters. In groups show a limited number followed by a readable overflow count. A passive avatar has no hover or pressed state. An assign or profile action has a named target, shared interaction states, and a 44 px touch hit area. Let associated names wrap without clipping the indicator.

### Dropdown menus and popovers

Use a menu for contextual actions and a popover for filters or other mixed content. Use the raised surface, 12 px radius, subtle edge, and raised shadow on light. Start at 192 px width, with 8 px panel padding and 36–40 px action rows on desktop. Use hover and pressed surface changes, a visible focus ring, and clear selected or checked states where relevant. Expose expanded state on the trigger. Follow menu keyboard conventions for action menus. For a form popover, use ordinary Tab order. Close on Escape and restore trigger focus after keyboard dismissal. Keep disabled actions identified if shown. Preserve filter values during loading. Constrain overlays to the viewport and use 44 px touch targets. Use a modal filter dialog when the content needs more usable space.

### Modals and confirmation dialogs

Use a modal for focused decisions or short forms. Use a 480 px maximum for confirmations, up to 640 px for wider content, 24 px padding, and the dialog radius and scrim. Name the dialog from its heading. Use standard button states, with an explicit verb such as “Delete project” for destructive confirmation and an available cancel path. Start focus on a safe choice or descriptive content, keep it within the modal, and restore it to the opener or logical successor. Escape dismisses when cancellation is available. During submission show status, preserve content on failure, and prevent repeated activation. On mobile use 16 px outer margins and a scrollable body for tall content. Keep focused elements clear of sticky actions.

### Tabs and segmented controls

Use tabs for associated content panels and segmented controls for a small set of mutually exclusive view modes, such as List and Board. Use a 40 px minimum row, label typography, and a 2 px persistent marker for the selected tab. Segments may use a surface fill and visible selected indicator. Apply shared hover, pressed, focus, and disabled behavior. Expose selected state and support arrow-key navigation for tab groups, with explicit activation when panel loading would delay navigation. Keep the selected control identifiable while its content loads. Allow horizontal scrolling of long tab rows with focus and selection scrolled into view. Keep segment labels short and touch targets at least 44 px.

### Empty, loading, and error states

Use state messages in the region they describe. Default to a short heading, supporting text, and one relevant action when useful. Use 16–24 px inset for local states and up to 48 px vertical spacing for page states. An empty project can offer “Create task,” while filtered results can offer “Clear filters.” Retain layout with static skeletons or a progress indicator and a readable busy message. For a failure explain what happened and offer retry or another recovery action. Put field errors at the field and preserve input. Keep existing content during refresh where possible. On narrow screens wrap messages and keep actions near their text. Apply shared button states to available actions.

### Toasts

Use a toast for brief, nonblocking feedback such as “Task moved.” Use a raised panel, label-sized title, optional status icon and message, and a named dismiss action. Keep width around 320–400 px and padding at 16 px. Use polite announcement for routine updates and reserve assertive announcement for urgent errors. Leave focus on the current task. Keep actionable or critical messages available until dismissed and give any expiring message a persistent equivalent when needed. Avoid stacking related notices. On desktop anchor to a viewport corner clear of controls. On mobile inset by 16 px and keep it clear of bottom navigation, safe areas, and focused fields. Dismiss and undo use shared button states and touch sizing.

## Responsive layouts

| Surface | Desktop | Tablet | Mobile |
| --- | --- | --- | --- |
| Public marketing | 1200 px container, split hero when preview remains readable, 80–96 px section rhythm | Two columns where content fits and about 64 px between sections | Copy and actions before the preview, 48 px between sections, compact navigation |
| Auth screens | Center a 440 px single-column form with a clear route back | Retain the same form and increase available side gutters | Use a full-width single-column form with 16 px gutters and natural scroll. This is layout guidance for future auth surfaces |
| App dashboard | Persistent 240 px sidebar and flexible main area. Group related metrics and keep the main task visible | Drawer or disclosure navigation, up to two content columns where practical | Single reading column. Put summary, status, and the next action ahead of secondary metrics |
| Sidebar and mobile navigation | Keep workspace, primary pages, and settings in predictable groups | Keep workspace name and opener in the header. Open navigation as needed | Use the same ordering in the drawer and a clearly labeled close control |
| Project and task views | Keep title, status, and view switcher together. Use a detail panel when space allows | Wrap filters and use an overlay or full view for details | Stack title, filters, and view controls. Use a dedicated detail view for long task content |
| Tables, boards, and forms | Use aligned columns, 280–320 px board lanes, and one-column forms by default | Scroll boards within their region and group related form fields only if labels fit | Show key list fields or a scrollable table. Keep board lanes scrollable and offer a List view and a “Move to status” action. Stack form fields |

Keep source order consistent with reading and focus order. Provide a label for independent scroll regions and keep selected tabs or active items in view. At narrow widths prioritize data needed to identify or act on a record, with a route to full details.

## Accessibility checks for implementation

- Target 4.5:1 for normal text, 3:1 for large text, and 3:1 for essential non-text indicators against adjacent areas. Check all actual state pairings. Verify color-independent status cues, focus visibility, and user text spacing. [WCAG 2.2](https://www.w3.org/TR/WCAG22/)
- Check keyboard operation, focus order, dialog dismissal and focus return, and focus visibility around sticky UI. Provide a skip link and semantic headings and landmarks.
- Use labels, instructions, and linked error messages. Communicate loading, success, and failure with text and appropriate live announcements.
- Check at 200% text zoom and a 320 CSS px viewport. Test touch targets and horizontal scroll at component boundaries. Provide a keyboard and single-pointer alternative for moving cards.
- Respect reduced motion and preserve meaningful controls and status cues when animation is removed.

## Usage examples

| Situation | Correct | Incorrect |
| --- | --- | --- |
| Project toolbar | Lime “Create task” and a secondary “Filter” action | Every toolbar button in lime |
| Required field | Visible label, control boundary, and “Enter a project name” linked to the field | Placeholder-only label and red outline alone |
| Task progress | A readable “In progress” label with optional visual emphasis | A colored dot as the only status |
| Small-screen board | Scrollable lanes, a List view, and “Move to status” | Clipped columns and drag-only reordering |
| Failed save | Preserve edits and show an inline explanation with retry | Clear the form and show a disappearing toast |
| Overlay | Named dialog, visible focus, and reliable cancel path | Decorative overlay with keyboard focus left behind it |

## Decisions for review

Approve the proposed status pairs, danger action shades, and dark foundation values before treating them as final product colors. The component sizes, breakpoints, and motion values are initial defaults to verify against the first implemented layouts. Dark-mode rollout, the final workflow status vocabulary, and the columns required in each narrow table depend on product implementation and usability review.
