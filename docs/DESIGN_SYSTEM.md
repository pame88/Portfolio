# Design system

## Direction and source of truth

The site is simple, sleek, and peaceful, inspired by Cape Cod dunes and beach.
`src/styles/tokens.css` owns shared visual decisions. The supplied beach
references inform eight muted colors: paired dune greens, paired sand beiges,
sunset pink, blueish lavender, sky blue, and ocean blue. Project artwork
retains its original colors and files; reference photographs are not published.

## Typography

- Georgia, with Times New Roman and generic serif fallbacks, gives page titles,
  chapter headings, project titles, and all header links a soft editorial character.
- Segoe UI, Helvetica Neue, Arial, and generic sans-serif fallbacks support
  subheadings, subtitles, body copy, labels, and captions.
- Headings use regular serif weight; sans-serif subheadings use medium weight.
  Fluid sizes and balanced wrapping preserve hierarchy on smaller screens.
- All three body-size tokens include a 2pt increase (about 2.67 CSS pixels);
  default body text is approximately 18.67px at the standard root size.
  Headings, navigation, captions, and labels retain their existing size tokens.
- No font service, new dependency, text texture, shadow, or animated greeting
  is required outside the homepage tide's intentional sand-writing treatment.
  System availability can slightly change font metrics, an
  intentional tradeoff for immediate rendering and zero font downloads.

## Coastal palette

| Primitive token          | Color     | Use                                                    |
| ------------------------ | --------- | ------------------------------------------------------ |
| `--color-grass-light`    | `#dce5ca` | Pale dune grass; footer and opportunity-pill surfaces  |
| `--color-grass-dark`     | `#4e6046` | Muted grass; footer and opportunity-pill text          |
| `--color-sand-light`     | `#f8f6f0` | Original warm off-white; page canvas                   |
| `--color-sand-dark`      | `#74634b` | Muted brown; carousel controls/captions and rules      |
| `--color-sunset-pink`    | `#efcdd2` | Pastel sunset pink; available paired surface           |
| `--color-horizon-purple` | `#5f5575` | Muted blueish purple; all text and controls on pink    |
| `--color-sky-light`      | `#d7e8ee` | Pastel sky blue; chapter waves and metadata-pill fills |
| `--color-ocean-dark`     | `#40596c` | Darker grayish-blue; body text, links, and site header |

Shared semantic color roles alias these eight primitives rather than defining
additional shades. Other has an owner-requested, page-scoped parchment/sepia
exception detailed below. Another owner-requested exception, `--color-on-tide`, is white
header ink used only while opaque dark wave water covers the link. Normal header
ink returns as that water clears. ReferenceGallery's close icon and keyboard
focus use the explicit white overlay-control exception below. VideoPreview's
play affordance has the owner-requested white/translucent-sand exception below.
No other white/black ink, opacity-derived UI
colors, or shadow colors are added. The pastel surfaces carry the reference colors.
The homepage tide illustration is an intentional art-only palette exception:
nine `--art-tide-*` tokens follow the owner's layered-blue reference, from
pure white and pale foam through muted blue to deep navy water. These fills belong only to decorative wave
artwork; they are not interface color roles and must not style text, links,
controls, or other page surfaces. The base UI palette retains its eight colors;
the temporary white tide-header ink and white overlay-close ink are explicit exceptions.
Section headers keep each pair together: dark beige on off-white, dark grass on pale grass,
blueish purple on pink, and ocean blue on sky blue. Darker members are
intentionally deep enough for legible small text, rather than pale pastels
that would fail contrast. Pink is the lighter member of the pink/purple pair;
purple is ink, not a background.

All four pairings meet at least 4.5:1 contrast, including labels and links.
Focus uses the same paired ink and exceeds 3:1. Borders are decorative,
not sole control or focus indicators.

Outside inline carousel controls/captions, reference galleries, and the footer,
all text uses the darker
grayish-blue ocean ink, including page titles, prose, subtitles, labels,
links, captions, and controls. The page stays off-white. The footer uses
the complete dune-green pair: pale grass with dark-green text and links.
The homepage greeting is the sole additional text treatment: existing dark-sand
ink on the off-white canvas, also meeting 4.5:1 contrast.
Other instead uses its documented parchment/sepia pair across the document.
All surfaces retain at least 4.5:1 text contrast.

Content in a card is a callout; feature/pain-point eyebrow/title pairs are
callout headers. All InsightCard variants have no fill: transparent surfaces
let the off-white page canvas and texture show through, with shared
ocean-blue `--color-ocean-dark` text, icons, links,
focus, and borders. Nested red/green InsightPills retain their semantic colors.
This card treatment does not change callout-header styling or the existing
blue statistic and pending-media callouts.
Microsoft alignment uses the same InsightCard treatment, with its automatic
"Alignment with Microsoft" title, decorative four-pane icon, and existing
compact reference examples below the description, aligned to its left edge
at all widths. This intentional alignment-card composition differs from the
right-hand media column retained by other variants.

Inline ImageCarousel chevrons, slide captions/descriptions, and focus rings
use `--color-sand-dark` brown on the page canvas, including both framed and
unframed slides. Hover and disabled endpoints retain brown ink without changing
button semantics. Captions inside unfilled callouts also use brown, retaining
4.5:1 contrast on the page canvas. Standalone image captions retain their existing ink. Fullscreen
overlay chevrons and track focus retain the documented white control exception
for contrast on the ocean-blue backdrop.

Labeled project metadata groups (Role, Tools, Skills, and any supplied Timeline
or Collaborators) use ocean-blue titles on the off-white canvas. Individual
pills use the shared sky pair: ocean-blue text and borders on pale-blue
fills. The metadata block itself retains the page canvas between groups.
Homepage skill pills use the same pair without recoloring surrounding copy.
Footer greens and semantic pain/opportunity annotation colors stay unchanged.

Dragon Copilot Redesign has an author-requested annotation exception:
InsightPill pain points use `--color-case-pain-surface` (light red) and
`--color-case-pain-ink` (dark red), verified at 4.5:1 or better. Opportunity
pills reuse the existing light/dark grass pair. Pain pills replace the visible
"Pain point:" prefix with a dark-red Fluent Pin matching their text, accessibly labeled "Pain point:".
Each pain point has a separate icon and text pill; multiple pills wrap with an 8px gap.
Opportunity pills likewise replace their category prefix with a Fluent Sparkle
(differentiate), Arrow Trending (enhance), or Megaphone (emphasize), with an
accessible category label. Icons inherit the pill's dark-green ink.
Each opportunity has its own icon/text pill.
These semantic annotation roles do not replace the
eight-color base interface palette or recolor other page content.
Goal lists use the official Fluent System Icons Target Arrow 24 Regular
through IconList site-wide, rather than custom-drawn icons. Overview pain-point
lists use heading-sized InsightPills with the official Fluent Pin 24 Regular.
Goal icons use `--color-goal-icon`, aliasing the shared ocean blue. Adjacent goal text retains
the normal accessible ocean ink and communicates the complete meaning.
DrC's goals and pain points each use the shared responsive three-column grid,
with a Fluent icon, concise h4 title, and short non-italic body description per item.
Their titles match the opportunity-type h4 titles: body font, `--type-heading-s`
size, medium weight, heading line-height, and tracking. Descriptions sit directly
under their titles with an 8px (`--space-2`) gap. Goals and Pain points keep their
original h3 size and style. Opportunity lists retain their normal body text.
An h3 followed by a three-column grid uses a 48px (`--space-12`) gap instead of
the usual 24px flow gap. This applies to Goals, Pain points, and Opportunities
without changing chapter, SectionHeading, or FeatureHeading spacing.
The three opportunity types reuse the shared three-column project grid,
progressing from one mobile column to two tablet columns and three desktop
columns, with no card fills or new breakpoints. Each title and italic introduction
retain their typography. Pain-point and opportunity h4 titles use
`InsightPill size="heading"`: the existing 20px text, 24px line-height, and medium weight
are inherited from h4, with 24px icons, a 16px icon/text gap, and 8px/16px
vertical/horizontal padding. Pain headings use the red pair; opportunity headings
use the green pair and matching Fluent Sparkle, Arrow Trending, or Megaphone.
Goals stay unchanged, and card pills retain caption sizing. Opportunity h4 titles
contain the pill; their italic paragraphs sit underneath, outside the pill.
The shared `opportunity-intro` wrapper keeps descriptions in grass-dark green
at their unchanged body size, with an 8px (`--space-2`) gap below the title and the
normal flow gap before the list. DrC bullet items omit terminal periods,
including goal and pain-point items; prose punctuation remains unchanged.
ReferenceGallery uses ocean-blue titles and thumbnail borders. Its native modal
uses an 80%-opaque ocean-blue backdrop and the unchanged original image with no
solid dialog fill or border. A white X icon dismisses it without a button fill
or border. The close target remains 48px, fixed at the viewport's top right;
its ink and focus outline use shared MediaOverlay's local `--overlay-close-ink: #ffffff`.
Expanded multi-image examples reuse ImageCarousel with the same white ink
and focus for its 48px chevrons, an extension of the overlay-control exception.
Originals fit the viewport uncropped, with no image processing or new carousel.
Alignment thumbnails use the existing 96px and 64px spacing tokens for smaller
content bounds; other reference thumbnails retain their original sizes.
Thumbnail focus uses ocean blue. While an example is open, root and dialog
scrolling and their scrollbars are disabled without reserving a gutter, and closing restores
scrolling without moving the underlying page.
VideoPreview reuses this overlay without a solid panel behind its framed video.
Its thumbnail play affordance intentionally uses local `--video-play-surface`
(dark sand at 75% opacity) and `--video-play-ink` (white): a 64px translucent brown
circle and solid white triangle with visibly rounded corners over the original
frame. The white icon maintains at least 3:1 contrast even over white imagery.
Center the triangle's visible bounds in the circle so its left edge and right
tip have equal horizontal gaps. Its path spans x=9 to x=18.735; the SVG viewBox
starts at x=1.8675 to center those bounds without changing size or rounding.
These colors belong only to that requested
media control, not card surfaces or general interface roles. Keyboard focus on
the thumbnail retains the card's paired ink. An optional card media slot is a
256px right column from the shared tablet breakpoint, stacking below copy/pills
on smaller screens. Its contents align to the right, including smaller
ReferenceGallery thumbnails at their existing size; cards without media keep
their existing layout.

Shared `.color-pair` styling with `--sand`, `--sky`, `--grass`, or `--sunset`
modifiers sets both background
and foreground together, including nested heading tones, secondary text,
links, hover states, borders, and focus rings. Do not select ink independently
from its surface. Hover retains the paired ink and never underlines text,
including brand, navigation, project cards, and prose links. Prose links
remain underlined at rest for discoverability; navigation links never underline,
including the current page, which retains its semantic `aria-current` state;
keyboard focus retains a visible outline without adding colors.

Existing tone names (`magenta`, `pink`, `orange`, `violet`) and complement
tokens remain compatible with authored content. They now resolve to the
eight-color palette. Chapter headers intentionally use the blue pairing
across all legacy tone values; pale sky-blue wave lines replace the older
sunset, sky, and grass panels. Purple remains the pink pair's dark ink,
not an independent surface. Heading tone names
respect their enclosing pair instead of forcing a different hue.
Legacy paint tokens and unused
art components are retained without publishing or rendering them. Their
assets and font licenses remain untouched; active layouts no longer load
painted fonts or import the decorative greeting.

## Layout and components

CaseStudyContents is an unfilled horizontal rail with ocean-blue moon markers
and centered uppercase caption-sized chapter labels beneath them. Shared sand rules connect
the markers. Equal-width columns stay horizontal on mobile while labels wrap,
and link targets retain a 48px minimum height and visible ocean-blue focus.
Static decorative moon shapes increase in illuminated area equally from a thin
10% crescent to a full circle. The
four-chapter sequence is 10%, 40%, 70%, 100%. There are no visible numbers or
colored panel in the inline rail. Enhanced navigation marks the viewed chapter
with `aria-current`. All inline chapters remain fully opaque; only in the
floating pill do inactive moons fade to 40% and labels to 90%, a decorative-opacity
exception with text contrast still at least 4.5:1.
At the viewport top it becomes a centered, off-white, blue-outlined floating pill,
16px from the top, with 16px moons and 48px targets. Hover or keyboard-visible
focus restores the full shared page width and chapter labels. Reserve the inline
rail's measured height and restore it when scrolling back. This behavior is
instantaneous, including under reduced motion; the no-JavaScript rail stays inline.
Only measured reserved height and item count use runtime custom properties.
On Dragon Copilot Redesign it sits
before Overview and includes Overview, Prototype, The product, and The process
in that order. Dragon Admin Center uses the
same component before Product overview for its three chapters: Product overview,
The design, and The process. Neither placement changes chapter-header spacing.

- Stacked feature highlights place existing introductory blue prose between the
  feature heading and hero media, with cards below the media. Preserve DOM reading
  order, all authored paragraphs, and the shared flow spacing. Do not invent missing
  introductions or change documented side-by-side feature layouts.
- Feature callout headers default to FeatureHeading's medium sans-serif scale,
  matching Dragon Copilot Redesign and all four Dragon Admin Center features.
  Keep the shared eyebrow, ocean ink, and 2x/1x external header spacing; the
  larger `l` variant remains available only when explicitly selected.
- Shared page canvases use `--texture-sand`, a small original, seamless SVG
  grain tile inspired by the supplied texture reference, not a copy of that image.
  Sparse, irregular flecks use the existing dark-sand color at varying strengths,
  leaving clear gaps that preserve the existing base color. Larger grains and
  direct compositing make the beige flecks visible rather than faint gray noise.
  The same tile appears on those page-specific backgrounds; photos, project
  artwork, controls, and the footer keep their existing surfaces. This static
  decorative opacity/blending exception caps fleck opacity at 12% to retain
  at least 4.5:1 text contrast even on its darkest pixels. About's sunset and
  sky backgrounds retain softer `soft-light` blending for contrast.
  The SVG's sand ink mirrors `--color-sand-dark`; it adds no colors, script, animation,
  layout layer, or external dependency. Asset URLs are resolved by the CSS
  build for root and repository-subpath hosting.
- ComputerFrame uses a static SVG recreation of the original laptop photograph,
  retaining its canvas proportions and screen opening. Its black glass, metallic
  rim, silver-base gradients, camera, and floor reflection are artwork-only
  material colors in `src/assets/computer-frame.svg`, not additions to the UI
  palette. The original PNG remains reference material; screen media and the
  shared desktop-footer original are unchanged. Do not animate the frame.
- Other opens with an original antique-style map: four ink-drawn islands,
  hatched coastlines, a compass rose, mountains, clouds, and a sailing boat.
  A scoped `color-pair` intentionally uses `--color-map-paper` parchment and
  `--color-map-ink` sepia, with `--color-map-land` for decorative land only.
  Both surfaces retain at least 4.5:1 text contrast. At the author's request,
  the whole Other page, including its header and footer, uses this pair and
  the existing Georgia stack, rather than the coastal colors and sans-serif
  body used elsewhere. The map cartouche supplies the page's h1; there is
  no separate visible Other title. These exceptions are scoped to Other.
  An irregular clipped edge and static
  radial gradient suggest aged paper without raster media or SVG filters.
  Terrain stretches to the responsive sheet as decorative artwork; individual
  icons retain their proportions and labels remain real HTML in a two-column
  grid. Labels wrap and the sheet grows with text rather than clipping content.
  SVG coordinates, hatching, and proportional placement are artwork geometry,
  not additions to the spacing scale. The map is static and needs no JavaScript.
  The existing creative project collection follows the map.
- About restores its circular approved portrait and placeholder biography,
  stacking on mobile and sitting side by side from 48rem.
  `--size-about-portrait` controls its diameter. Its introduction uses the
  existing sky-blue/sunset-pink/sky-blue gradient fading into the page canvas,
  with a sky-blue header background; contact content and the dune-green footer
  retain the shared coastal treatment.
- Keep the existing 4-128px spacing scale and fluid page gutters. All nonzero
  spacing, colors, font sizes, radii, shadows, and timing use shared tokens.
  Zero, intrinsic sizing, and structural percentages are CSS mechanics.
- PageContainer fills available width with shared side padding by default;
  `width="full"` explicitly removes padding. There is no centered max-width
  cap. Long desktop prose lines remain an intentional full-width tradeoff.
- Section owns default vertical rhythm. Heading and Text do not add section spacing.
  Nested groups must not duplicate gutters. Section's optional named `heading`
  slot sits outside its padded content container, providing an explicit
  viewport-wide chapter-art region without viewport-unit breakouts or negative
  margins. The body keeps its existing gutter.
  Project narratives replace stacked Section padding with collapsing margins:
  eyebrow/title callout and section headers use `--space-callout` (two body-text
  line-heights) above and half that token (one line-height) below. This includes
  process section headers such as "Current pain points" and pain-point callout
  headers such as "Dense and cumbersome UI". Chapter headers retain
  `--space-chapter` (four) above and
  `--space-callout` (two) below. Adjacent headers
  share the larger gap. These typography-derived tokens intentionally sit
  outside the fixed spacing scale. Non-heading section boundaries retain their
  existing combined Section spacing; chapter artwork and internal padding are
  unchanged. Section headers have no top rule or extra top padding.
  Narrative sections end with SectionDivider, a neutral rule inside the page
  gutters, two body-text line-heights after their final content.
- Grids start at one column, become two at 48rem, and optionally three at
  72rem. Typography and gutters scale fluidly without page-specific breakpoints.
- Homepage Selected work intentionally uses one project per row. At 48rem
  and above, each row pairs equal-width image and details columns with a
  48px gap; below that breakpoint, details follow the image. Rows have 64px
  separation. Skills reuse the project-metadata pill styles; thumbnails
  remain complete and uncropped. Other listings retain their grid layout.
  Home ends its main content after Selected work, without a closing promotional
  section or divider; the shared site footer remains.
- Home uses TideGreeting to cycle the three author-approved phrases every
  five seconds while the introduction is visible.
  An original nine-band blue-to-white SVG tide descends over the header and introduction,
  changes the phrase under cover, then retreats upward and leaves scattered
  bold line-drawn shells with staggered settling motion. This is an intentional exception
  to the previously static welcome, not a return to painted typography.
  The tide is clipped at the actual start of Selected work, measured before
  each cycle rather than assumed from a fixed header height. Introductory
  phrases share a grid cell that reserves the tallest phrase's height, and
  equal shore bands above and below center the greeting within its introduction
  and reserve space for shell artwork, with no eyebrow or visible animation controls.
  This intentionally increases the introduction's height without moving work
  during text changes. There is no replay button or divider.
- The rotating greeting uses the shared Georgia heading font, matching Selected
  work. It intentionally departs from ocean ink to evoke lettering carved into
  sand; no retained source font is published.
  A static SVG filter models finger-drawn grooves rather than flat printed ink:
  displacement roughens letter edges by at most 1.2px per axis, morphology builds
  a narrow raised sand bank, grain lighting textures the recessed strokes, and a
  dark inner upper edge gives them depth. The outer bank matches the light-sand
  canvas exactly. The interior and inner edge use existing dark sand, with only
  15% grain modulation so the strokes stay lighter than full-strength shaded ink.
  No additional sand colors are introduced; lighting also uses existing light sand.
  The dark-sand base remains readable if filters are unsupported. Filter offsets,
  grain, and bank widths are decorative lettering geometry, not layout spacing. The text
  remains semantic, selectable HTML with its existing reduced-motion and no-JS
  behavior; there is no animated texture. Its body-scale line height leaves room
  for ascenders and descenders. Other headings and the page canvas
  remain unchanged.
- `--interval-tide` is 5000ms between cycle starts; `--duration-tide` is 3400ms
  for arrival and retreat; `--duration-tide-turn` extends arrival by 400ms;
  `--duration-tide-shell` is 440ms. Greeting replacement happens at full cover,
  at the turnaround, followed immediately by withdrawal. The full 3800ms wash still
  finishes before the next five-second cycle.
  The deeper wave edge uses `--height-tide-edge`, bounded between 256px and
  512px using existing spacing tokens. Its 900-unit drawing spreads neighboring
  contours by 64 units nominally. A larger measured edge-height allowance increases
  visible band spacing, not just drawing-space distances.
  The wash extends through three quarters of Selected work's top padding, leaving
  the last quarter as a dry gap above its heading. This art-only reach adjustment
  accommodates wider bands and deeper curves without clipping or moving content.
  At each cycle, the edge height is capped at 2.1 times the measured space between that limit and the lowest of the navigation,
  reserved greeting, or complete shell shore. Measuring the whole shore guarantees
  coverage before and after each randomized scatter, not just for current shells. The leading
  contour stays within 481-899 units of its 900-unit drawing, so the opaque wash
  covers the greeting and all shells at turnaround while its full curved edge fits above the
  section boundary. Arrival stops at zero translation with no downward overshoot;
  clipping is only a safety boundary, not the visible shoreline. The section's
  remaining top padding leaves a dry gap above the Selected work heading.
  It shares the chapter artwork's 75rem
  minimum drawing width, so mobile crops broad swells rather than compressing
  them. Its nine opaque bands put a pure-white leading edge against the dry page and
  deep navy behind it, adapting the owner's reference for a wash from above.
  Each band has its own matching solid water, painted over its SVG edge by one
  CSS pixel to prevent a visible anti-aliasing seam at fractional positions.
  `tideWavePaths` combines a changing-amplitude, changing-wavelength swell with
  opposing currents. Internal bands use stronger 26/14-unit bends and faster
  opposing phase rates; they can cross each
  other, but cannot overtake the leading edge. Analytic tangents generate
  smooth cubic curves, not rigid sheets translated sideways.
  Every wash descends vertically and immediately withdraws straight back up,
  without diagonal sweeps or shear. Randomized amplitude (80-175 drawing units),
  wavelength (1600-2400 units), phase, and off-center position vary the shoreline
  from rounded arcs to pronounced deep curves. Faster opposing small ripples
  continuously deform the incoming water and matching foam. The broad bend
  softens toward deeper bands to keep all nine contours inside the drawing.
  All variations
  retain the measured coverage, clipping, timing, scroll behavior, and motion safeguards.
  A requestAnimationFrame
  loop updates paths only during the active wash and is canceled on completion
  or interruption. All layers withdraw in one continuous eased motion without
  intermediate keyframes, pauses, or forward surges. Darker layers finish
  sooner; the three lightest layers retreat more slowly and fade throughout.
  Arrival takes 1080ms with `--ease-tide-arrival`, continuously advancing while
  strongly decelerating toward its furthest reach rather than holding still.
  Its front-loaded easing reserves the last 40% of arrival for less than 5%
  of the travel, making the final approach visibly slower without extending
  arrival or altering retreat. There is no
  delayed retreat: only the instantaneous zero-velocity point needed to reverse
  direction. Throughout arrival, a smooth compaction gradually pulls the
  darker contours 55% closer to the unchanged white leading edge, easing in
  and out over the full approach rather than bunching up at the end. Blending
  both positions and tangents preserves smooth curves and keeps every band
  behind the shoreline. This compact geometry persists through withdrawal.
  Retreat spans 1156ms for the deepest band to 2720ms for
  the shallowest: darker bands recede faster to compensate for their closer
  approach, while the white edge retains its existing timing and easing.
  `--ease-tide-retreat` gives
  withdrawal and foam fading a gradual acceleration and deceleration instead
  of the quicker UI easing. Arrival is faster and withdrawal longer while
  the complete 3800ms cycle and five-second start cadence remain unchanged.
  A separate SVG foam layer follows
  arrival, then retains the furthest wash line while water recedes. Its original
  tapered ribbons drift backward slightly and fade independently; their geometry
  freezes on arrival completion. Water and foam opacity are intentional illustration-only
  exception to the opaque UI palette, not a new text or control treatment.
  Foam ribbons retain 11-41 drawing-unit midpoint thickness. Only one six-patch
  trail is left at the turnaround edge, with no additional rows during withdrawal.
  Interruption cancels all foam animations.
  Path coordinates, transforms, phase rates, foam fading, and shell rotation
  are decorative-art geometry, not new UI-scale values. Water uses the
  documented `--art-tide-*` exception. Shells add a separate art-only exception:
  `--art-shell-pink`, `--art-shell-rose`, `--art-shell-lilac`,
  `--art-shell-lavender`, and `--art-shell-sand` provide pastel pinks, purples,
  and light brown. No shell uses red, blue, or green. These colors remain bold
  outlines and lighter hatching, not solid silhouettes or new interface roles.
  Their slight irregularity, non-scaling strokes, varied rotations, and staggered
  landing evoke the supplied embroidery reference without publishing it.
  Each wash chooses one to five shells at every viewport size, never repeating
  the preceding count. Resize retains that count. Each shore band has its own
  horizontal slots so five shells still fit on phones without collisions.
  Shells vary in size using a 48px-64px token-based responsive base and per-drawing
  art scales. Their fully opaque inks and 2.2px outlines make them more prominent.
  Connection, resize, and each fully covered greeting change reshuffle horizontal
  slots, positions, and rotations. Rotated bounds and a 4px artwork clearance keep
  drawings inside their slots and out of the heading, navigation, and Selected work.
  The static fallback retains all five with varied sizes and colors in fixed safe
  positions. No viewport-specific shell count or local media-query exception remains.
  No image, font, video, or external
  service is loaded for the tide.
- There is no pause/replay button. Escape stops the current cycle immediately
  and suppresses future waves until navigation/reload; a visually hidden instruction
  makes this available to screen-reader users without adding visible UI.
  Reduced motion disables the tide and shell motion. Without JavaScript, the
  first greeting and shell scatter remain static.
  Scrolling never interrupts an active wash, even when the introduction leaves
  the viewport. An offscreen introduction suspends only future cycles.
  Hidden tabs, header keyboard focus and text selection suspend cycles.
  Header pointer activation, Escape, resize,
  and focus interactions finish any current wash immediately so navigation
  and focus are never obscured. Resuming waits a fresh five seconds.
  Touch gestures outside the header and keyboard scrolling do not cancel water.
  During a wash the actual header is stacked above the artwork, without a
  background fill or duplicate navigation. Links turn white only when the two
  darkest opaque bands cover them, tracked against their SVG contours. Ink
  changes immediately to avoid fading white text over the cleared canvas.
  The overlay stays pointer-transparent and real links remain clickable;
  keyboard focus and header pointer activation still clear the wave immediately.
  Decorative artwork is hidden from assistive technology and pointer-transparent;
  inactive phrases are hidden from both sight and screen readers. Text changes
  are not live announcements, and the main heading remains semantic HTML.
- The header has no background fill, allowing the off-white page canvas to show through.
  Its text remains ocean blue, with no bottom border.
  Header navigation uses 1.125rem plain sans-serif links via `--type-nav`,
  without spray texture or shadow, padded targets, visible
  focus, native wrapping, and `aria-current` for the
  current page, with no underline in any state. The Eamonn Burke brand and links use
  ocean-blue ink in every state; keyboard focus remains outlined.
  Footer uses a quiet dune-grass surface with matching dark-green copy and links.
- Chapter headings retain their 24px text inset but replace filled panels
  with original SVG wave-line artwork behind the title. All use pale sky-blue
  lines and ocean-blue ink on the off-white canvas, an intentional exception
  to the former solid-panel treatment. Chapter headers themselves are transparent:
  no white/off-white fill or duplicated texture covers the underlying page canvas.
  Ink meets 4.5:1 on both the canvas and
  the wave color. No additional shade or opacity blend is introduced. Their
  full-width heading slot lets the artwork reach both viewport edges; an
  internal PageContainer keeps labels and titles on the original alignment.
- `--height-section-wave` sets every motif to 18rem (288px at the default root
  size), independent of page width and shape. Three overlapping bands each
  contain twelve strands. Broad swells blend with slower bends and small
  ripples for unequal crests and troughs; strand spacing gently gathers and fans
  across the width. Taller swells and a wider strand fan use more of the
  existing vertical art region without changing header height or spacing.
  Section-id-seeded wavelengths, amplitudes, and phases give
  each chapter slightly different geometry, not just a translated copy.
  Generation happens at build time and is stable across reloads and hosting
  base paths. Smooth cubic joins share the homepage tide's curve helper,
  without changing its animated contours.
  Their coordinates and 1-unit strokes are original SVG
  artwork, not UI spacing exceptions. Non-scaling strokes retain line weight.
  `--width-section-wave` keeps the drawing at least 75rem wide: a clipped
  viewport-wide art layer crops it centrally on narrow screens rather than
  squeezing the waves. On larger screens only horizontal scale changes;
  vertical scale remains fixed. This decorative-art crop does not affect
  project media and cannot introduce horizontal page overflow.
  Header content has the same minimum height but can grow for wrapped or
  enlarged text; the centered motif keeps its height and never clips copy.
- Wave decoration is hidden from assistive technology, nonfocusable, and
  pointer-transparent, with no animation under any motion preference.
  Smaller section headers use ocean-blue ink on off-white without a top rule; their
  narrative sections end with a shared neutral divider.
  Labels, semantic heading levels, anchors, and spacing preserve structure.
- Pages do not render back buttons. The brand links home; primary navigation
  links to Other and About. Carousel controls retain simple line chevrons,
  not painted marks.
- All project introductions put title, description, and labeled Role, Tools,
  and Skills pills in the left column, with the uncropped hero in the right
  column from the shared tablet breakpoint. Optional Timeline and Collaborators
  follow Skills. The two equal columns use the shared 48px gap and vertically
  center their contents. Mobile stacks copy, metadata, then hero in DOM order.
  Without hero media, copy uses a single full-width column. Pills remain
  noninteractive list items, and demonstration warnings remain visible.
  The legacy `introLayout` values only control the category eyebrow.
- At tablet widths and above, project introductions intentionally use 32px
  section padding instead of the larger chapter spacing.
  Hero images are centered at their natural aspect ratio and capped by
  `--height-project-hero` (55svh). The introduction grows naturally with longer
  titles, descriptions, metadata, or enlarged text instead of clipping to the
  viewport. This is a display-size exception to full-width project media,
  not a crop or source-resolution change. Body media, cards, and other sections
  retain their existing sizing.

## Media and interaction

Project thumbnails always show complete images at grid-column width and
natural height. Other media preserves natural composition unless the author
explicitly selects a crop. Do not change source dimensions or re-encode
approved images as part of styling.

Carousels reserve the tallest slide's height. Each 48px button occupies a
side rail with an 8px gap, intentionally trading some small-screen image
width for unobstructed media and captions. Single-image and unenhanced
galleries use the full width. Native scroll snap supports touch; buttons and
keyboard move immediately. Counts are screen-reader-only. There is no
autoplay; without JavaScript, the scrollable gallery remains accessible and
nonfunctional controls stay hidden.

Focus is visible and hover is never the only affordance. Reduced motion
removes nonessential transitions and animations. Internal links and assets
must work at both root and repository-subpath deployments.

## Enforcement

`npm run validate` checks formatting, Stylelint token rules, Astro/TypeScript,
and focused tests, including measured palette contrast. Inline styles are
reserved for validated custom-property parameters such as media ratio.
SVG coordinates and stroke widths are artwork, not UI-scale exceptions.
Responsive browser checks complement automated validation.

See [Components](COMPONENTS.md) for APIs.
