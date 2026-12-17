# Component inventory

Components live under `src/components/` by concern and consume shared tokens.
Pages compose these building blocks rather than duplicating their styles.

| Component       | API and intended use                                                                                                        |
| --------------- | --------------------------------------------------------------------------------------------------------------------------- |
| SiteHeader      | Georgia brand and primary navigation, semantic current-page state, responsive wrapping without a JS menu                    |
| SiteFooter      | Shared dune-grass footer; honest placeholder status, no invented contact links                                              |
| PageContainer   | `width`: content (default, full width with shared side padding), full (unpadded)                                            |
| Section         | `width` plus optional `id`; container and predictable vertical spacing                                                      |
| Heading         | `as`: h1-h4; `variant`: display, graffiti, xl, l, m, s; optional `tone`: magenta/blue/orange/violet                         |
| Text            | `as`: p/div; `size`: l/m/s; `tone`: primary/secondary; `variant`: body (default) or subtitle                                |
| ProjectCard     | Typed entry; complete lazy thumbnail at natural height, category/year, serif title, sans-serif description; one linked card |
| ProjectGrid     | Typed entry array; optional `columns`: 2/3; empty state; responsive grid                                                    |
| ResponsiveImage | Imported `ImageMetadata`, required `alt`; optional caption/credit, priority, crop; original full-resolution file            |
| VideoPlayer     | Source, poster, accessible label; optional captions/transcript; decorative mode with reduced-motion handling                |

`BaseLayout` supplies document metadata, skip link, header/footer, and main
landmark. `ProjectLayout` supplies project introduction and metadata around
a free MDX body.

The [project-page-layout skill](../.github/skills/project-page-layout/SKILL.md)
records Dragon Copilot Redesign's shared layout rules for all pages, without
imposing its narrative or chapter structure on unrelated page types. Update
the skill with future changes to the template's typography, colors, spacing,
or composition.

BaseLayout accepts optional `bodyClass` for an intentional page-scoped
treatment. Other uses it to apply the shared color-pair mechanism to the
whole document; its footer overrides the default grass pair only on that page.

VideoPlayer's optional `showCaption` defaults to `true`. Set it to `false` to
omit the visible figure caption (including any transcript link) without
removing the video's accessible `label`. The eat! concept video opts out.

Section's optional named `heading` slot renders before its padded body
container. Place a chapter SectionHeading directly in that slot to make its
wave artwork viewport-wide while preserving the original title and body
gutters. ProjectLayout groups narrative Sections in `project-content`, where
header margins replace stacked Section padding. Other Sections retain their
existing spacing.

Page titles, chapter headings, and project-card titles use Georgia serif.
Subheadings, subtitles, and body text use system sans-serif. Heading level
expresses semantics, while `variant` selects size. The legacy `graffiti`
variant now uses the calm section-heading scale without effects. Existing
tone names respect the enclosing light/dark coastal pair; they do not
override the surface's matching ink. See [Design system](DESIGN_SYSTEM.md).

## Project introduction

Role strings and arrays normalize to a list, so each role receives its own pill.
Shared `pill-list` and `metadata-pill` styles keep project metadata and homepage
skills visually consistent. Labeled project pill groups use ocean-blue titles
on the page canvas, with the shared sky color pair on individual pills:
ocean-blue text and borders on pale-blue fills. Homepage skill pills use the
same pair. Keep the space between groups on the page canvas rather than filling
the entire metadata block blue. Footer and semantic annotation colors stay unchanged.

All project introductions use the shared `project-hero` composition. At tablet
widths and above, title, description, and metadata sit in the left column,
with hero media centered in the right column. Role, Tools, and Skills appear
under the description as labeled pill groups, followed by any supplied Timeline
or Collaborators. Empty groups are omitted. On mobile, the same DOM order
stacks title, description, metadata, then hero. Without hero media, the copy
uses the full width without reserving an empty column.
The existing `introLayout: hero-first` value now only omits the category eyebrow;
`standard` retains it. Both use the same composition and pill styling, and
demonstration entries retain their placeholder warning.

ProjectLayout wraps its introduction in `project-intro`. At tablet widths and
above, shared styles retain compact introduction spacing and the
viewport-relative `--height-project-hero` cap. Source dimensions and uncropped
image proportions are retained; body media is unchanged.
Project content follows the introduction without a divider line. Other shared
rules remain unchanged.

## SectionHeading

Accepts stable `id`, `title`, short structural `label`, optional `as`
(`h2` default, or `h3`), and `tone` (`blue` default, `pink`, or `violet`).
Composes Heading. Chapters use original pale-blue wave lines behind
ocean-blue labels and titles on the off-white canvas, rather than filled
panels. Chapter headers have a transparent background with no background image
of their own, allowing the existing page canvas and texture to show through.
Three overlapping wave bands combine broad swells, slower bends, and small
ripples rather than repeating an identical crest. Their wavelengths, amplitudes,
and phases vary slightly by chapter, while uneven strand spacing gathers and
fans along each curve. Taller swells and a wider strand fan give the artwork
more vertical spread without increasing the header height or margins.
`chapterWavePaths` derives the contours from `id` at build
time, so each chapter has distinct, stable geometry without client-side state.
It reuses the tide artwork's pure cubic-curve helper for smooth joins; the
homepage tide's geometry and behavior are unchanged. Every motif is 288px high;
header content may grow at large text sizes without clipping. Artwork is
aria-hidden, nonfocusable, static, and cannot intercept pointer events.
Use `slot="heading"` as a direct child of Section for full-width chapter
artwork. Its internal PageContainer preserves the title's shared gutter and
24px inset. The art clips a drawing at least 75rem wide on narrow screens;
larger viewports stretch it horizontally without changing its height.
The existing `tone` API remains compatible, but all chapter headers now use
the requested blue pairing instead of the earlier multicolor panels.

`SectionHeading as="h3"` is a **section header**, such as "Current pain points."
Section headers use ocean-blue text on off-white, with no top rule or
top padding. They share callout headers' two body-text line-heights above and
one below, including when followed by a nested flow wrapper.
A directly following plain heading does not add its own top margin.
A narrative section extends from one section header to the next
(or the end of its chapter/page), even when it contains multiple layout Sections
and feature/pain-point callout headers.
Place `SectionDivider` after all of that section's content, before the next
section header, chapter, or page ending. It renders a semantic horizontal rule
inside the shared gutters, with two body-text line-heights above it. Do not
put a divider immediately above a section header as part of the header itself,
or after every layout Section or callout header. Include a divider after the final
narrative section too. DrC Redesign has three process sections; DAC has four.
Labels communicate reading order, not outcomes. Dragon Admin Center keeps
all chapter/subsection anchors, ordering, and semantic heading levels.
Listening Parties, eat!, and ReXplore use the same full-width chapter component
for their walkthrough, concept video, presentation, and research process headings,
preserving their former Markdown anchors.

## Navigation

SiteHeader links to Other and About; the Eamonn Burke brand links home.
The document title suffix also uses Eamonn Burke. No link or project-card
text is underlined on hover; keyboard focus rings remain visible. Navigation
links are never underlined, including the current page; `aria-current` retains
the accessible selected-page state.
The Other listing retains `/creative/` and the internal `creative` category,
but page titles, navigation, and project category labels display Other.
UX/product projects remain directly accessible from the home selection
without a separate Work listing. No pages or project layouts render back
buttons.

SiteFooter uses the shared grass color pair: pale dune-green background
and dark-green text, links, focus rings, and borders. Body copy elsewhere
remains grayish-blue outside paired section headings.

## FeatureHighlight

Accepts stable `id` and `title`, with default introductory copy, named `media`,
and named `solution` slots. At tablet widths and above, media sits left of the
introduction and the solution spans both columns below. On smaller
screens, reading order is introduction, media, then solution.
Dragon Admin Center uses this composition for its environment picker.
Its responsive rules share the global tablet block so custom media resolves
against the token stylesheet, as it does for project grids.

`FeatureHeading` accepts stable `id`, `title`, and optional `variant` (`m` default,
or explicit `l` for the larger scale). All four Dragon Admin Center
features share the standard medium treatment, including the heading inside
FeatureHighlight. It pairs
the medium sans-serif heading scale with the shared "Feature highlight" label styling,
without a subsection rule. Other feature sections keep their existing body layouts.
Stacked feature sections place their existing introductory prose before the hero
image, video, carousel, or placeholder, with cards afterwards. Keep this order
in the DOM using the existing flow wrapper rather than CSS reordering.
Within each card list, put all differentiators first, then enhancements,
then Microsoft alignment, retaining the relative order within each category.
Dragon Copilot Redesign uses unnumbered titles and `variant="m"` to match its
Overview h3 subheaders, retaining the shared label and feature spacing.
Optional `label` overrides the default "Feature highlight" eyebrow, and `as`
(`h3` default or `h4`) preserves semantic nesting independently of visual size.
The redesign's three unnumbered pain points use `label="Pain point"`, `as="h4"`,
and `variant="m"` to match its feature headings.

Eyebrow/title pairs are **callout headers**, not card callouts. They have
two body-text line-heights of external space above and one below;
section headers use the same spacing, and chapter headers keep four above
and two below. The shared `--space-callout`
and `--space-chapter` tokens derive from body size and leading. Adjacent headers
share the larger gap through normal block-margin collapsing rather than adding
their margins. Nested flow wrappers and the media-left FeatureHighlight keep
the same rhythm without extra Section padding. Chapter artwork and internal
eyebrow/title spacing are unchanged.

## CaseStudyContents

Accepts `items: readonly { id: string; title: string }[]` in chapter order.
Place it inside Section before the first chapter. Dragon Copilot Redesign
links to Overview, Prototype, The product, and The process from this position,
not from inside Overview. Dragon Admin Center uses the same component before
Product overview, linking to Product overview, The design, and The process
instead of the former two-link bullet list.
The labeled navigation uses a semantic ordered list and native fragment links.
An unfilled horizontal rail connects decorative ocean-blue moon phases, with
centered uppercase caption-sized chapter labels below. Equal-width columns and wrapping
labels preserve the horizontal arrangement on mobile without private breakpoints.
Thin shared sand rules connect the markers without crossing them or the labels.
Moons grow from 10% illuminated area to a full circle in equal increments across
the chapter count (10%, 40%, 70%, 100% for four chapters). Each path combines an
outer semicircle and an elliptical terminator; a single chapter gets a full moon.
The moon shapes are static, aria-hidden, and nonfocusable; their shape indicates
chapter order, not active progress. Link targets are at least 48px tall with
visible keyboard focus. Without JavaScript the unfilled full-width rail and
native fragment links remain usable.

A native custom element tracks the last chapter heading above the viewport's
upper third (defaulting to the first). The current link gets `aria-current="location"`
and, only while floating, a medium-weight label; inactive moons then fade to 40%
opacity and labels to 90%, preserving readable text and unfaded focus rings.
The inline rail keeps every chapter fully opaque. When the rail's original top
crosses the viewport top, it becomes a centered fixed pill 16px from the top.
The pill uses the off-white page surface, ocean-blue border, smaller 16px moons,
and 48px link targets; its compact labels stay accessible through link names.
Hover or keyboard-visible focus expands it to the full shared page width and
restores 24px moons, labels, and connectors. Leaving hover/focus collapses it.
The original measured height is reserved to prevent scroll jumps, and scrolling
back above the original position restores the inline rail. A frame-throttled
scroll handler and ResizeObserver maintain state without React, animation, or
dependencies; disconnect removes listeners, pending frames, and fixed state.

## IconList

Accepts `items: readonly { title: string; description: string }[]` and optional `icon: "goal" | "pin"` (default
`"goal"`). It renders a semantic list with a decorative Fluent System Icons
Target Arrow 24 Regular icon beside goals, or a heading-sized pain pill for `icon="pin"`.
Dragon Copilot Redesign uses it for the Overview's three goals and three pain points.
Use this Fluent icon for goal lists site-wide, not a custom-drawn substitute.
The official SVGs live in `src/assets/icons/target-arrow.svg` and `pin.svg`, with their
MIT notice in the adjacent `LICENSE.txt`. Its geometry is unchanged; only
the fill uses `currentColor` for ocean-blue `--color-goal-icon` ink or
the pain pill's dark-red ink for the pin variant.
Source: [Microsoft Fluent System Icons](https://github.com/microsoft/fluentui-system-icons/blob/main/assets/Target%20Arrow/SVG/ic_fluent_target_arrow_24_regular.svg).
Pin source: [Fluent Pin 24 Regular](https://github.com/microsoft/fluentui-system-icons/blob/main/assets/Pin/SVG/ic_fluent_pin_24_regular.svg).
Icons remain 24px. Shared spacing tokens provide a 16px icon/text gap;
the shared project grid supplies its 32px item gap.
wrapped text stays aligned after the icon. The list retains its accessible list
role when markers are removed. Goal icons are hidden; pill icons have accessible
category labels. All icons are nonfocusable.
Preserve approved wording; DrC bullet items, including goals and pain points,
omit terminal periods. Do not restyle unrelated bullet lists
or add card backgrounds, JavaScript, or dependencies.

Each semantic list item contains an h4 title and a short non-italic body description,
with an 8px (`--space-2`) gap between them. The titles match opportunity-type titles and
retain the body font, `--type-heading-s` size, medium
weight, heading line-height, and tracking. Descriptions use existing case-study
content, not new claims. The list reuses `project-grid project-grid--three`:
three desktop columns, two tablet columns, and one mobile column.
DrC's Goals and Pain points h3 headings retain their original size and style.
Opportunity types use `project-grid project-grid--three` with one `flow` group
per type: three columns on desktop, two on tablet, and one on mobile. Preserve
the type order, italic introductions, and all supplied items. Group each title
and italic introduction in an `opportunity-intro` wrapper within its `flow` group: there is
an 8px (`--space-2`) gap between them, while the list retains its shared flow gap.
For all three Overview groups, shared flow styling leaves 48px (`--space-12`)
between the h3 section title and its three-column grid, increased from 24px.

Opportunity h4 titles contain `InsightPill size="heading"` with the corresponding
Fluent Sparkle, Arrow Trending, and Megaphone 24 Regular icons for differentiate,
enhance, and emphasize. These vendored SVGs retain their official geometry and
the adjacent MIT notice. They share the lists' 24px size and 16px icon/text gap,
with the pill's dark-green ink and pale-green surface. Pain h4 titles use the
same size with the red pair. Italic introductions sit outside the pills directly below the headings,
using the same dark-green ink through `opportunity-intro`,
with an 8px (`--space-2`) gap. Sources: [Sparkle](https://github.com/microsoft/fluentui-system-icons/blob/main/assets/Sparkle/SVG/ic_fluent_sparkle_24_regular.svg),
[Arrow Trending](https://github.com/microsoft/fluentui-system-icons/blob/main/assets/Arrow%20Trending/SVG/ic_fluent_arrow_trending_24_regular.svg),
and [Megaphone](https://github.com/microsoft/fluentui-system-icons/blob/main/assets/Megaphone/SVG/ic_fluent_megaphone_24_regular.svg).

## ComputerFrame

Accepts an imported image `src` and descriptive `alt`. For video, set
`type="video"`, import the original with `?url`, and supply its native `width`
and `height`; `alt` provides the video's accessible label. Layers the original
media inside the approved ComputerFrame artwork as one responsive figure.
The shared artwork is `src/assets/computer-frame.svg`, a static vector recreation
of the original rounded black lid, camera, angled glass reflection, and silver
base. It retains the original 19755 x 11791 canvas and screen opening
(x: 2400, y: 674, width: 14975, height: 9340), so screen/footer positioning is
unchanged. The original `ComputerFrame.png` remains source reference only.
SVG gradients and artwork-only material colors belong to this asset, not UI
tokens. It contains no embedded raster, animation, or script. Loading it as a
decorative image isolates its SVG IDs across multiple frames.
Framed videos reuse VideoPlayer's playback handling, play muted and inline,
loop indefinitely, and show no native controls, custom buttons, or caption.
They pause for reduced motion and when Escape is pressed; an accessible
description announces the Escape shortcut. With JavaScript disabled they
remain still. Standalone videos keep their existing controls and captions.
Set `autoplay={false}` for an on-demand framed video: it uses no preload and
stays paused until its owner explicitly starts it. An optional imported `poster`
provides a still while loading. VideoPreview owns opening and stopping this mode.
Source dimensions reserve the frame's aspect ratio. The screenshot uses contain
within the screen area above the shared DesktopFooter, without cropping or
stretching. Screenshots use their natural width-relative height, shrinking only
when necessary to keep the footer visible. The footer absorbs remaining screen
height instead of leaving a gap above the screenshot. Its artwork retains the
native 2490:73 ratio at the top of a flexible backing, extended below using
`--art-footer-surface: #1f1f1f`, sampled from the original's bottom edge.
Tall screenshots may leave dark space at the sides to preserve all content.
A 1px dark seam extends beneath the frame's antialiased opening
edges so the page canvas cannot appear as a white border around the footer.
Every instance automatically includes DesktopFooter; do not duplicate its image.
It renders the owner-approved `src/assets/desktop-footer.png` unchanged, with
source dimensions and an empty alternative. The taskbar is noninteractive and
hidden from assistive technology. Its weather, apps, clock, and date are part
of a static screenshot, not live data or the viewer's desktop.
Screen-opening coordinates are tied to
the supplied frame's native dimensions and must be remeasured if it changes.
DesktopFooter owns the approved taskbar image and matching artwork-only backing,
rather than interface tokens. ComputerFrame owns the black
`--art-screen-surface`, an artwork-only exception, not a new interface color.
The frame is decorative and images load lazily. Inline framed video reserves its
original aspect ratio, uses metadata preload, and preserves the same screen/footer
fit as images without re-encoding. The shared components
remain available for future screens; DAC no longer includes the closing frame.

DesktopFooter has no props, scripts, or per-instance overrides. Changes to its
image apply to every ComputerFrame. The repository
skill at [computer-frame](../.github/skills/computer-frame/SKILL.md) documents
the authoring workflow for future screens.

## ImageCarousel

Accepts unique `id`, accessible `label`, and nonempty `slides` array of
imported `src`, descriptive `alt`, and optional `caption`. Composes
ResponsiveImage without cropping or re-encoding. Its scroll-snap track
supports touch and a focusable keyboard surface.

A native custom element adds simple line-chevron buttons, a
screen-reader-only polite count, ArrowLeft/ArrowRight and Home/End
navigation, and resize alignment. Buttons retain Previous image/Next image
labels, 48px targets, visible focus, and disabled endpoint states. Side rails
keep controls off artwork and captions. Controls do not wrap and are omitted
for one image. There is no autoplay or animated scrolling. Without JavaScript,
all slides remain scrollable and nonfunctional buttons stay hidden.

Inline carousel chevrons, captions/descriptions, and keyboard focus use
shared dark-sand brown, including framed captions and ResponsiveImage
figcaptions. Hover and disabled endpoints retain brown ink; disabled controls
remain semantically disabled. Standalone image captions are unchanged.

Set optional `framed` to render each slide through ComputerFrame with the
shared DesktopFooter. Captions remain outside the laptop. The default stays
unframed, so DAC's already-framed originals and existing galleries are unchanged.
Set `overlay` only inside MediaOverlay: originals fit the viewport without
cropping, and chevrons inherit the overlay's white control ink and focus.
Disabled endpoint chevrons are hidden while preserving their side rails.

## ReferenceGallery

Accepts `label` and a nonempty `images` array of imported `src` and descriptive
`alt`. Optional `showTitle` defaults to true; set it to false for an inline
comparison already introduced by its card copy, as with the Heidi reference.
Set `compact` for alignment examples: thumbnail content is 96px wide and
64px high instead of 128px by 96px, retaining padding and focus space.
Set `framed` for screenshot media inside cards: thumbnails use ComputerFrame
and its shared desktop footer, filling the existing card media column with
focus padding rather than the small bordered reference tiles. Use
`showTitle={false}` when the card already supplies context. Activation expands
the unchanged screenshot original through the same accessible overlay; it does
not rasterize or enlarge the laptop composition. Do not use a bare
ComputerFrame in a card when the image needs expansion.
An ocean-blue "Examples" label introduces small thumbnails with shared ocean-blue
outlines and rounded corners in a horizontally scrollable row. Native links
open the full-resolution originals without JavaScript; a custom element
progressively enhances ordinary activation to a native modal dialog with a
dimmed ocean-blue backdrop and an existing ImageCarousel of originals, with no solid dialog
fill or border. A white X icon with no button fill or border at
the viewport's top right keeps a 48px target, an accessible "Close image" label,
and white keyboard focus against the darker backdrop. Thumbnail focus
uses ocean blue. Escape has an explicit dismissal handler for
embedded browser support; focus containment and focus return use native dialog
behavior. Clicking the backdrop also dismisses the view. Every instance
owns its own dialog; no duplicated IDs or external dependencies are needed.
The backdrop uses existing ocean-blue ink at 80% opacity. Titles, thumbnail
borders, and backdrop use the shared ocean token. The close icon and its
focus outline use the documented component-local white exception, as do
multi-image chevrons. The expanded view starts at the selected thumbnail;
Previous/Next image, track arrow keys, Home/End, and endpoint states reuse
ImageCarousel. Single-image examples have no navigation controls.
An open example locks root scrolling through `:has(dialog[open])` and prevents
internal dialog scrolling. Neither the page nor the dialog shows a scrollbar,
and no empty scrollbar gutter is reserved. Dismissal restores normal scrolling at the original page position;
the lock also releases when an open gallery is removed.

## MediaOverlay and VideoPreview

MediaOverlay is the shared native dialog shell used by ReferenceGallery and
VideoPreview. It accepts `label`, `closeLabel`, and slotted media. It owns the
transparent, borderless presentation, 80%-opaque ocean-blue backdrop, white X
and focus outline (`--overlay-close-ink`), 48px dismiss target, Escape/backdrop
dismissal, and scrollbar-free root scroll lock. Native dialog provides focus
containment and return. Media owners call `showModal()` and handle media cleanup.

VideoPreview accepts an approved video `src`, imported `poster`, and descriptive
`label`. The poster is a lossless, native-size freeze frame extracted from that
same video, not another recording or an autoplaying thumbnail. Both thumbnail
and expanded playback compose ComputerFrame and its shared desktop footer.
A 64px translucent dark-sand brown circle (75% opacity) with a solid white play
triangle with visibly rounded corners overlays the thumbnail. Its accessible,
keyboard-focusable link opens the original video
without JavaScript or on modified activation.

Ordinary activation opens MediaOverlay and immediately plays from the beginning,
muted, inline, looping, and without video controls. The closed dialog never
autoplays or preloads the clip. Explicit activation can play under reduced motion;
switching to reduced motion pauses it without automatically resuming.
Close, Escape, backdrop dismissal, and removal stop/reset the video and release
the scroll lock. Reopening starts from the beginning. Playback rejection is
logged and exposes a readable notice with an original-file fallback link.
Expanded frames fit within both viewport dimensions without cropping or scrolling.

## Callouts and annotations

Content in a card is a **callout**; its surrounding eyebrow/title pair is a
**callout header**. InsightCard callouts (differentiators, enhancements, Microsoft
alignment, and opportunities) all have no fill, with shared ocean-blue
text, icons, links, focus, and border. Their red/green annotation pills retain
their semantic colors. Statistic and pending-media callouts keep their existing
blue treatment. The unfilled blue-outline card treatment applies to every InsightCard variant.

InsightCard automatically places a bold singular "Differentiator" or
"Enhancement" title above its copy according to its variant; do not add separate
plural group headings. It wraps copy with an optional named `pill` slot
and uses an 8px (`--space-2`) gap between its title and following content.
The pill slot contains one or more InsightPills, wrapping with an 8px gap. It uses the shared surface, border,
spacing, and 16px `--radius-card` token. Copy fills the available card width;
the pill sits beneath it at every viewport size, aligned to the copy's left
edge after the icon, with a shared 8px vertical gap. Untagged entries remain
full-width cards without inventing annotations.
The optional named `media` slot accepts VideoPreview or ReferenceGallery.
For framed stills, use ReferenceGallery with `framed`, as in the patient
documentation/context enhancement, so the image remains expandable.
At the shared tablet
breakpoint it occupies a 256px right-hand column beside the copy/pill group;
on narrow screens it stacks below that group, right-aligned and shrinking to fit.
Content aligns to the column's right edge: videos fill the column, while a
single ReferenceGallery thumbnail retains its existing size and focus padding.
Cards without media retain their existing full-width copy and spacing.
Its `variant` defaults to `differentiator`, with a decorative outlined sparkle
on the left. Set `variant="enhancement"` for the same card with an upward-arrow
icon. Icons inherit existing ink, reserve their width, and remain hidden from
assistive technology; each card's bold title communicates the category.
Use `variant="opportunity"` to group a pain point's opportunities in one
unfilled callout with ocean-blue ink and the same upward-arrow icon. Put the bold title
"Opportunities to improve" and its list inside the card. The redesign has three
such cards, with two, two, and one opportunities respectively. Card variants
differ by their content and icons, not their fill color.
Use `variant="alignment"` for the automatic "Alignment with Microsoft" title
and decorative four-pane icon. Keep all alignment prose inside the card and
put its existing ReferenceGallery in the named `media` slot.
Unlike other card media, alignment examples render below the description,
aligned to its left edge at every viewport size; use ReferenceGallery's
`compact` option. Other card variants retain their right-hand media column.

InsightPill accepts `kind="pain"` or `kind="opportunity"` and slotted text.
Its optional `size="heading"` inherits the enclosing h4's typography rather than
the default caption scale, preserving 20px text, 24px line-height, and medium weight.
It uses 24px icons, a 16px icon/text gap, and 8px/16px vertical/horizontal padding.
Use it inside the Overview's pain-point and opportunity h4 headings; keep Goals
unchanged and keep card annotations at the default caption size.
Keep italic descriptions outside both the pill and h4, as sibling paragraphs
inside `opportunity-intro`. They retain body typography and green text.
Pain pills automatically prepend the official Fluent Pin in the pill's dark red ink, with
an accessible "Pain point:" label; pass only the pain-point text, without a prefix.
Use a separate pill in the same named slot for each pain point, never a combined
comma-separated label. Pain pills retain the documented red surface/text pair;
Opportunity pills require `opportunity="differentiate"`, `"enhance"`, or
`"emphasize"` and prepend the matching Fluent Sparkle, Arrow Trending, or Megaphone.
The icon inherits the pill's dark-green ink and has an accessible
"Opportunity to [type]:" label. Pass only the opportunity text, without a prefix,
and keep one icon/text pill per opportunity. The grass surface/text pair is unchanged.
MediaPlaceholder accepts a descriptive `label` and visibly marks missing
media rather than rendering broken or nonfunctional embeds.
CaseStudyStat accepts author-supplied `value` and `description`, using the
existing sky surface, ocean ink, and display typography without invented
outcomes.

## AboutMap and MapLandmark

AboutMap owns the Other page's parchment sheet, decorative inline SVG terrain,
compass, and typed four-landmark list. MapLandmark accepts `kind`
(`gargoyle`, `photography`, `music`, or `art`) and `title`, rendering an original
decorative icon and a semantic h2. Landmarks are deliberately not buttons or
links until author-approved destinations exist. All artwork is aria-hidden;
real HTML labels carry the content. No image dependency or client script is used.

## Retained inactive artwork

PaintMarks and SprayGreeting remain in the source but are not imported by
active pages. TideGreeting replaces the static home greeting without restoring
font-loading scripts or decorative paint. Retaining the older files does not
add them to the published page or approve other source media.

## TideGreeting

Homepage-only introduction accepting `greetings`, a readonly tuple of at least
two strings supplied by the author. Composes Section and Heading, retains the
reserved height for the tallest greeting using overlapping grid cells. The greeting
is centered horizontally and vertically within its introduction. There
is a homepage-only sand-writing treatment: the shared Georgia heading font, the existing
dark-sand ink, and a static SVG filter that roughens the contours, builds a narrow
raised sand bank, lights the grain, and shades the inside upper edge of each groove.
The greeting stays selectable semantic HTML, not outlined SVG text or an image.
The overlapping cells reserve its line height even without JavaScript;
no font asset or external service is loaded. The outer bank matches the light-sand
page canvas; the interior uses existing dark sand with only 15% grain modulation,
keeping it lighter than the earlier full-strength shaded treatment.
The greeting matches the Selected work title's font family.
There is no eyebrow, replay button, or pause button. Reserved shore bands above and below
the heading scatter original ShoreShell artwork without overlapping text or navigation.
On connection, resize, and each covered greeting change, visible shells receive
shuffled horizontal slots and fresh random positions and rotations. Rotated bounds
stay inside their slots and clear of the heading; rearrangement during a wash
happens under the water, before settling begins.
Each wash selects one to five shells, excluding the previous count so it always
changes. Resize only repositions the existing selection. Separate horizontal slots
within each shore band accommodate all five shells even on phones.

Its native custom element uses the Web Animations API for a five-second
start-to-start cadence. During each 3800ms cycle a nine-band wave arrives,
the greeting changes only while covered at the turnaround, and the water
immediately retreats as the shells
settle in a staggered sequence. The absolutely positioned, clipped overlay measures the existing
`selected-work` boundary and three quarters of its top padding; the remaining
quarter is a dry gap above the heading. The homepage caps the decorative edge height to 2.1 times
the remaining space below the header, reserved greeting, and entire shell shore.
Measuring the shore rather than only currently visible shells covers every
possible scatter, including the replacement arrangement. At full reach the leading
contour's 481-899-unit range within the 900-unit drawing covers that whole area
while the entire curved edge stays above the overlay boundary. Arrival stops at
zero translation rather than overshooting into the clip.
Each solid water sheet extends upward by one edge height, keeping it connected
to the top of the clipped overlay throughout travel.
The homepage
requires the shared `site-header` for focus protection. Timing comes from
timing tokens; `tideTimeMilliseconds` accepts both `ms` and `s` because production
CSS optimization can change units. The component owns presentation and lifecycle handling.
The pure `tideWavePaths` helper supplies the original layered contours.
Every wash travels straight down and immediately back up, without corner sweeps
or shear. `createTideVariation` samples phase, amplitude (80-175 drawing units),
wavelength (1600-2400 units), and off-center position once per wash, ranging from
rounded arcs to pronounced deep curves. Both water and foam share those
parameters. Faster opposing currents ripple the edge throughout arrival;
deeper bands soften the broad bend to stay within the drawing.
Randomness is sampled once per cycle, never per frame. No reference photograph
is embedded or published.
It combines a breathing swell with opposing currents and independent internal
bands, then uses analytic slopes for continuously smooth cubic paths. Internal
bands can cross, but remain behind the leading edge. A taller 900-unit drawing
with 64-unit nominal band spacing, stronger 26/14-unit internal currents, and
faster opposing phase rates makes each layer bend more independently.
The 256px-512px responsive edge and larger measured-height allowance widen the
rendered bands rather than just increasing drawing coordinates. Each band has a separately
animated wrapper containing its SVG edge and matching solid water, preserving
the seam-free overlap. `--duration-tide-turn` extends arrival by 400ms so the
water keeps advancing slowly as it approaches its furthest reach. Arrival uses
`--ease-tide-arrival` for a brisk entry and a pronounced slow final approach;
the last 40% of arrival covers less than 5% of its travel, without a stationary hold or
retreat delay. Foam follows the entire advancing phase, then fades as withdrawal
begins. These animations share the normal cancellation lifecycle; no extra timer
can restart an interrupted wash.
Retreat then uses one continuous eased movement per layer, without an
intermediate stop or second run-up. Arrival takes 1080ms, with more of the
unchanged cycle reserved for gradual withdrawal. `--ease-tide-retreat` gives
water and foam a gentler acceleration and deceleration than UI transitions.
Throughout arrival, darker contours gradually move 55% closer
to the white leading edge without changing that edge or its matching foam.
Compaction eases in and out over the whole approach, not just its final moments.
`tideWavePaths` blends contour positions and tangents; the compact spacing
persists through withdrawal. The darkest layer retreats faster in 1156ms;
durations increase toward the shallow edge, whose 2720ms retreat completes the
cycle. The three lightest layers fade throughout their slower withdrawal.
`tideFoamPaths` builds irregular, tapered ribbons along that same leading edge,
with 11-41 drawing-unit midpoint thickness for a more visible foam line.
Their separate layer follows arrival, then freezes its contours at maximum reach:
patches drift only backward and fade at staggered rates as the water pulls away.
An active-only requestAnimationFrame loop updates those contours rather than
sliding fixed shapes; foam geometry updates only during arrival.
Only one six-patch foam trail remains at the turnaround edge. No additional
rows are deposited during withdrawal; its drift and fade share the normal
cancellation lifecycle.
The illustration's nine `--art-tide-*` colors span deep blue to pure white and are a
documented art-only exception; temporary white header ink uses the separate
`--color-on-tide` role.

Reduced motion and no-JavaScript rendering preserve static text and artwork.
Escape stops waves for the rest of the visit, with a screen-reader instruction
and no visible control. Document visibility, introduction visibility,
header keyboard focus, and text selection gate scheduling. Scrolling does not
interrupt an active wash; leaving the viewport only suspends future cycles.
Header pointer activation, Escape, focus/selection changes, and resizing
finish the current animation; subsequent cycles wait a fresh five seconds.
Listeners, observers, timers, animation frames, and animations are cleaned up on disconnection.
The existing header is raised above the decorative overlay only during a wash.
Active-frame SVG hit testing marks each real link white while it is fully backed
by the two darkest water bands; no cloned or noninteractive navigation is used.
The component clears its header attributes on completion or disconnection.
Greeting changes are not live announcements. See the motion exception in
[Design system](DESIGN_SYSTEM.md).

## ShoreShell

Decorative original SVG line drawings accepting a typed `variant`: `scallop`,
`whelk`, `spiral`, `clam`, or `cockle`. Bold outlines and lighter hatching evoke
the owner's embroidery reference without copying or embedding that source image.
Drawings inherit their ink and have no solid fills. TideGreeting owns randomized
placement and rotation, varied responsive sizes, and staggered settling motion.
Shells use art-only pastel pink, rose, lilac, lavender, and light-sand inks.
No shell uses red, blue, or green. These illustration colors do not add interface
color roles.
One to five shells are scattered across the reserved shore at every viewport size;
the count changes with each wash. Without JavaScript, all five retain safe static
positions. SVGs are hidden from assistive
technology, nonfocusable, and pointer-transparent through their decorative container.

## Composition

ProjectGrid accepts `layout="rows"` for the homepage: one project per row,
with an uncropped image on the left and the eyebrow, title, description, and
supplied skill pills on the right at tablet widths and above. On mobile,
the image stacks above its details. ProjectCard accepts the same layout
option; the default grid layout and other listings are unchanged.

```astro
<Section>
  <Heading as="h2" variant="l">
    A section title
  </Heading>
  <Text size="l">Supporting content supplied by the author.</Text>
</Section>
```

MDX authors import shared media and sections rather than recreating layouts.
See [Content guide](CONTENT_GUIDE.md) for a complete example. Extend this
inventory only when a concrete project needs a missing shared pattern.
