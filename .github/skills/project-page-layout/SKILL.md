---
name: project-page-layout
description: Create or update layout on any portfolio page, using Dragon Copilot Redesign as the shared reference. Use for typography, color, spacing, chapter and section headers, callout headers, card callouts, introductions, and media composition. Keep this skill synchronized with approved template changes.
---

# Portfolio page layout

## Read before editing

Read `README.md`, `AGENTS.md`, `docs/COMPONENTS.md`, `docs/CONTENT_GUIDE.md`,
and the layout/token requirements in `docs/DESIGN_SYSTEM.md`. Use
`src/content/projects/dragon-copilot-redesign.mdx` as the canonical visual
composition reference, not as content to copy into other pages.

## Scope and maintenance

- These rules are shared across all portfolio pages. Apply the relevant
  typography, colors, gutters, spacing, and components consistently; do not
  force a case-study chapter structure onto home, About, or Other.
- For an approved layout change on Dragon Copilot Redesign, update the shared
  tokens/components and applicable call sites, this skill, and the owning
  documentation together. This includes typography, color, spacing, header
  treatments, cards, and media composition. Do not leave a page-local styling
  fork or describe an obsolete layout here.
- Preserve documented intentional page-specific treatments, including the
  homepage tide and Other's map. Record new approved exceptions in the owning
  guide rather than silently making them global.

## Visual system and terminology

- Use the shared tokens in `src/styles/tokens.css`; never copy resolved pixel
  values or hex colors into page-specific styles. Typography, colors, paired
  surfaces/inks, radii, and responsive gutters follow `docs/DESIGN_SYSTEM.md`.
- Page titles and chapter headings use the existing Georgia serif treatment.
  Section headers, callout headers, and body text use the shared system sans-serif
  styles. Keep their existing weights and token-based sizes; choose heading
  levels for semantics, not appearance.
- A **chapter heading** is SectionHeading's default h2: numbered chapter
  eyebrow and title with full-width pale-blue wave artwork and ocean ink.
  Its background is transparent, with no fill or background image of its own;
  the page canvas and texture show through beneath the static wave artwork.
  Keep the shared 288px motif and pale-blue non-scaling strokes. Three bands
  blend uneven swells, slower bends, and small ripples, with gently gathering
  strand spacing. Stable chapter ids subtly vary wavelengths, amplitudes, and
  phases at build time: each chapter has different contours, not a shifted
  copy of a regular repeating wave. Do not add runtime randomness or animation.
  Let taller swells and a wider strand fan use more of the existing art height;
  do not increase header height or margins to spread the artwork vertically.
- A **section header** is `SectionHeading as="h3"`, such as "Current pain
  points": an eyebrow/title pair with ocean-blue ink on off-white. It has no
  top rule or extra top padding.
- A **section** is the narrative from one section header to the next, or to
  the end of its chapter/page. It can span several layout Section components
  and contain several feature or pain-point callout headers. Do not confuse these
  narrative boundaries with every layout Section wrapper.
- A **callout** is content in a card, not an eyebrow/title pair. Differentiator,
  enhancement, and opportunity callouts use InsightCard. All InsightCard
  variants have no fill, letting the page canvas and texture show through,
  with shared ocean-blue text, icons, links,
  focus, and border. Keep nested pain/opportunity pills red/green. Statistic
  and pending-media callouts retain their existing blue treatment.
- A **callout header** is a FeatureHeading eyebrow/title pair. Product features use
  the default "Feature highlight" label; pain points use `label="Pain point"`.
  FeatureHeading defaults to the standard medium `variant="m"`, including all
  four DAC features and the heading inside FeatureHighlight. The redesign's
  feature and pain-point titles are unnumbered and use the same medium scale;
  pain points keep `as="h4"` below their section header.

## Spacing and section endings

- Measure external header spacing in surrounding body-text line-heights,
  using `--space-callout` (2x) and `--space-chapter` (4x). Section headers and
  callout headers both have 2x above and 1x below (`--space-callout` divided by
  two), including before prose, media, and nested flow wrappers.
  Chapter headings retain 4x above
  and 2x below. Keep the existing internal eyebrow/title gap and chapter art.
- ProjectLayout's `project-content` and shared flow rules prevent Section
  padding from stacking with header margins. Preserve collapsing margins:
  adjoining header gaps use the larger required gap, not their sum. Do not
  add spacer elements, duplicate gutters, or page-specific margin fixes.
  A plain heading immediately after a section or callout header contributes
  no extra top margin; the shared header owns that lower gap.
- Use SectionDivider once at the end of each narrative section, after all
  its content, outside layout Section wrappers. Import it from
  `src/components/layout/SectionDivider.astro`. It supplies a neutral semantic
  horizontal rule within the shared page gutters and a 2x line-height gap
  above the rule. The next header supplies its own normal gap below the rule.
- Include the final section's divider. Do not put rules on the top of
  section headers, or add rules after individual feature/pain-point callout headers.
  In the template, "Current pain points" ends after all three pain points and
  their opportunity cards; "Competitor audit" and "Internal audit" each have
  their own closing divider.

## Shared structure

- Add typed MDX under `src/content/projects/`. The existing generated route
  and ProjectLayout own document metadata, site chrome, title, introduction,
  hero, and project metadata. Do not create a parallel page template.
- All project introductions use the shared split hero: title, description,
  then labeled Role, Tools, and Skills pills in the left column, hero media
  centered in the right column from the shared tablet breakpoint. Optional
  Timeline and Collaborators follow Skills. Use equal columns and the shared
  48px gap; do not crop or change source dimensions. Mobile stacks copy and
  metadata before hero media in DOM order. Without a hero, use one full-width
  copy column. Keep the existing desktop hero-height cap and allow copy to grow.
- Use `introLayout: hero-first`, as the reference does, only to omit the category
  eyebrow; `standard` retains it with the same split composition. Only supply author-approved
  descriptions, images, roles, skills, tools, dates, and collaborators.
  Leave unknown optional metadata out; never borrow another project's details.
- Labeled project metadata groups use ocean-blue titles on the page canvas.
  Individual pills use the shared sky pair: ocean-blue text and borders
  with pale-blue fills. Apply this to Role, Tools, Skills, and any supplied
  Timeline or Collaborators. Keep the metadata block's surrounding canvas
  unchanged. Homepage skill pills share the same pair; surrounding project-card
  text keeps its existing ink. Keep footer greens and semantic annotation colors
  unchanged.
- Use the existing Section component for every major narrative block.
  Section owns gutters; ProjectLayout and header margins coordinate vertical
  rhythm. Do not add reading-width caps,
  duplicate padding, or private breakpoint/layout styles.
- For chapter headings, place SectionHeading directly in Section with
  `slot="heading"`, a unique stable `id`, a concise numbered `label`, and
  the author's chapter title. This preserves full-width blue wave art
  with shared text gutters.
- Use FeatureHeading for product feature h3 headings. Each substantial
  feature gets its own Section. Use SectionHeading with `as="h3"` and a
  numbered process label for section headers.
- In stacked feature highlights, place the existing introductory blue prose
  after the heading and before hero media, followed by enhancement/differentiator
  cards. Keep that reading order in the DOM using the existing flow composition,
  not CSS reordering. Preserve all introductory paragraphs and media placeholders.
  Do not invent a blurb for Navigation, which has none. Keep documented
  side-by-side treatments such as DAC's environment picker unchanged.
- Use h4 for groups below a feature, not h2/h3 chosen just for size.
  Keep a single h1 owned by ProjectLayout.
- Group prose in `div class="flow"` where appropriate. Preserve content
  ordering, existing anchors, accessible heading order, and responsive media.
- Use IconList for goal lists, as in the redesign Overview. Pass the approved
  goal titles and short descriptions through its typed `items` prop. Each goal has a decorative
  official Fluent System Icons Target Arrow 24 Regular icon on the left instead
  of a bullet, using shared ocean-blue `--color-goal-icon` ink, shared spacing,
  and aligned wrapped text. Use Fluent goal icons site-wide, never custom-drawn
  substitutes. Keep the vendored SVG geometry and adjacent MIT notice.
  Preserve semantic list markup and
  keep icons hidden and nonfocusable; leave other bullet lists unchanged.
  The Overview's pain-point list uses `icon="pin"`, wrapping each h4 title in
  a red `InsightPill size="heading"` with the official Fluent Pin. Both lists use the shared
  responsive three-column grid. Each list item has an h4 title matching
  opportunity-type titles and a short non-italic body description directly beneath
  it, with an 8px (`--space-2`) gap. Derive descriptions from the existing narrative;
  do not invent claims or outcomes. Keep semantic list markup and accessible pill icon labels.
  Goals and Pain points keep their original h3 size and style.
  Put each opportunity type's heading, italic introduction, and list in a `flow`
  group within `project-grid project-grid--three`: three desktop columns, two
  tablet columns, and one mobile column. Nest the title and italic introduction
  together, wrapping each differentiate, enhance, and emphasize h4 title in
  a green `InsightPill size="heading"` with the matching `opportunity` prop.
  Heading pills inherit the existing 20px/24px medium h4 typography, use 24px icons,
  a 16px icon/text gap, and 8px/16px vertical/horizontal padding. Preserve Goals
  and default caption-sized card pills. Put the pill inside each opportunity h4,
  with its italic body paragraph underneath, outside both h4 and pill.
  Wrap the pair in `opportunity-intro` for shared grass-dark green description ink,
  with an 8px (`--space-2`) gap between them. Retain normal flow
  spacing before the list. Preserve approved wording and type order, but omit
  terminal periods from all DrC bullet items, including goals and pain points.
  Use the shared 48px (`--space-12`) gap from each h3 section title to its
  three-column grid, including Goals, Pain points, and Opportunities.
- Use CaseStudyContents inside Section before the first chapter for a concise
  case-study contents nav. Pass typed `items` with actual chapter `id` and `title`
  values in chapter order. The redesign includes Overview, Prototype, The product,
  and The process above Overview, not inside it. Overview is chapter 01 and
  Prototype chapter 02; preserve their anchors. DAC includes Product
  overview, The design, and The process before Product overview, replacing its
  old inline bullet navigation. Use its unfilled horizontal
  rail with ocean-blue moon markers, thin sand connectors, and centered chapter
  uppercase captions below. Grow moon illumination in equal increments from 10% to a full
  circle (10%, 40%, 70%, 100% for four chapters). Keep equal-width columns on
  mobile with wrapping labels, native fragment links, and visible focus.
  Moon shapes remain decorative and static. The native enhancement marks the
  viewed chapter with `aria-current`. All inline chapters stay fully opaque.
  Only in the floating pill does the current chapter gain a medium label,
  with inactive moons at 40% opacity and labels at 90% to preserve text contrast.
  When the original rail reaches the viewport top, reserve its measured height
  and show a centered off-white, blue-outlined floating pill 16px from the top,
  with 16px moons and 48px targets. Hover or keyboard-visible focus restores
  full shared page width, 24px moons, and labels. Scrolling back restores the
  unfilled inline rail; without JavaScript it remains ordinary chapter links.
  Keep the behavior instantaneous under reduced motion. Do not add numbers,
  back buttons, or unrelated page redesigns.

## Media and content

- Invoke the `computer-frame` skill for laptop mockups. ComputerFrame always
  includes the shared DesktopFooter; do not copy either component's artwork.
  Use its shared static SVG laptop recreation, not the original raster frame.
  Preserve the original canvas proportions, screen opening, and material styling;
  do not introduce frame motion.
- For framed videos, use ComputerFrame with `type="video"`, an imported `?url`,
  original `width`/`height`, and descriptive `alt`. They play muted and inline,
  loop indefinitely, and show no video controls, playback buttons, or captions.
  Preserve reduced-motion handling, Escape-to-pause, and the shared footer.
  Standalone videos retain their existing controls.
- For enhancement/differentiator videos, put VideoPreview in InsightCard's
  named `media` slot. It shows a lossless freeze frame inside ComputerFrame on
  the card's right (256px from the shared tablet breakpoint), stacking below
  copy/pills on mobile. Do not autoplay the thumbnail or change cards without media.
  Overlay a large translucent dark-sand brown circle (75% opacity) and a solid
  white play triangle with visibly rounded corners.
  Center its visible bounds, with equal gaps from the circle to the left edge
  and right tip; do not center only the SVG container.
  Activation opens the same transparent, scrollbar-free MediaOverlay as examples,
  with a white X and focus restoration, and immediately plays the framed muted
  loop without controls. Closed videos do not preload or play; dismissal/removal
  stops/resets them. Explicit playback is allowed under reduced motion; preference
  changes still pause it. Preserve paired thumbnail focus, original-file fallback,
  and visible/logged playback errors. Keep the existing large section media unless
  the author explicitly requests replacing it.
- Use the existing ImageCarousel for multiple related images. Set `framed`
  for screenshots that require ComputerFrame; leave it off for process
  images or already-framed originals. Inline carousel chevrons, descriptions/
  captions, and keyboard focus use shared dark-sand brown, including hover
  and disabled endpoint ink. Standalone image captions are unchanged.
  Keep white fullscreen overlay controls and track focus for contrast against
  the dark backdrop. Never build another carousel.
- Use ReferenceGallery for small, single-row reference thumbnails that
  expand into an accessible modal. Its no-JavaScript links open originals.
  Put a card's comparison gallery in InsightCard's named `media` slot, as with
  the Heidi patient-page reference. Keep its existing thumbnail size and focus
  padding, right-aligned beside the copy on desktop and below it on mobile.
  Use `showTitle={false}` when the copy already introduces the example.
  For framed screenshots in card media, use ReferenceGallery with `framed`
  rather than a bare ComputerFrame. It keeps the shared laptop/footer thumbnail
  inside the card media column and expands the unchanged original screenshot
  through the same overlay, including keyboard activation and focus return.
  Keep the existing small tiles for unframed references and alignment examples.
  "Examples" titles and thumbnail borders use ocean blue. The overlay uses an
  ocean-blue backdrop at 80% opacity with just the unchanged original image:
  no solid dialog fill or border. Dismissal is a white X icon with no button
  fill or border, retaining its accessible 48px target and white keyboard focus.
  Use the documented component-local white close-ink exception; keep thumbnail
  focus ocean blue. Image and video overlays share this blue backdrop.
  Lock page and dialog scrolling while an example is open. Show no scrollbar
  or reserved scrollbar gutter. Restore scrolling at the same page position on every
  dismissal path. Keep this behavior when changing overlay colors or layout.
- Use ResponsiveImage for unframed process images and imported originals.
  Do not downsample, crop, stretch, or re-encode approved screenshots.
- Use MediaPlaceholder for pending media. Keep explicitly italicized
  bracketed placeholders recognizable as placeholders, not published claims.
  Non-italic bracketed directions are instructions, not body copy.
  Ask about missing media rather than silently dropping instructions.
- Use InsightPill for labeled pain-point/opportunity annotations and
  CaseStudyStat for author-supplied statistics. Do not invent metrics,
  demonstrations, outcomes, or metadata.
  Pain pills supply an accessible dark-red Fluent Pin matching their text instead of a visible
  "Pain point:" prefix; pass only the pain-point text. Use separate pills for
  multiple pain points in the same named slot, wrapping with the shared 8px gap.
  Preserve their red surface/text pair. Opportunity pills require the typed
  `opportunity="differentiate"`, `"enhance"`, or `"emphasize"` prop and supply
  the matching Fluent Sparkle, Arrow Trending, or Megaphone in the pill's green ink.
  Omit the visible category prefix, retain the accessible icon label, and use
  one icon/text pill per opportunity. Overview pain-point and opportunity h4
  headings use the same semantic pairs through `size="heading"`; Goals remain blue.
- Wrap differentiator and enhancement entries in InsightCard and put any existing InsightPill
  in its named `pill` slot. Each card automatically starts with its bold singular
  "Differentiator" or "Enhancement" title, then content, then any pill. Do not add
  separate plural group headings. Keep an 8px (`--space-2`) gap between every
  InsightCard title and its following content. Leave untagged entries untagged. Cards keep the
  annotation beneath the copy at every viewport size, aligned to the text's
  left edge after the icon, with the shared card gap.
  The default differentiator variant has a decorative left sparkle; use
  `variant="enhancement"` for enhancements with an upward-arrow icon.
  Put all differentiators first in each card list, followed by enhancements and
  then Microsoft alignment. Preserve the relative order within each category.
- Group each pain point's opportunities in one `InsightCard variant="opportunity"`.
  This uses the same unfilled ocean-blue treatment as other InsightCards and
  an upward-arrow icon.
  Put the bold title "Opportunities to improve" inside the card, followed by
  the opportunities as a list. The template has three cards containing two,
  two, and one opportunities respectively. Preserve all supplied copy.
- Wrap Microsoft alignment content in `InsightCard variant="alignment"`.
  It supplies the bold "Alignment with Microsoft" title and decorative four-pane
  icon using the same blue treatment and spacing as other cards. Keep all prose
  inside the card and put existing ReferenceGallery examples with `compact` in
  its named `media` slot. Alignment examples render below the description,
  aligned to the copy's left edge at every width, with smaller 96px by 64px
  thumbnail content. Other cards keep their existing side media.
  Expanded multi-image references reuse ImageCarousel with white overlay
  chevrons and keyboard navigation, starting at the selected thumbnail.
  Blocks without examples remain text-only.
- Keep media lists typed in a nearby content module when that improves
  readability; content stays in MDX, not a bespoke rendering framework.
- New exceptions or APIs need a demonstrated use and documentation in
  their owning guide. Keep pages static without React or new dependencies.

## Verify

- Run `npm run validate` and the relevant production build.
- Check the new route and home listing at `/` and a repository subpath,
  including mobile and desktop widths.
- Measure actual gaps around headers in the browser, including across layout
  Section boundaries and nested flow wrappers. Verify equal 2x/1x callout-header
  and section-header spacing, and unchanged 4x/2x chapter spacing without added
  Section padding.
- Check that chapter waves have distinct, stable contours with smooth joins,
  no clipped crests or overflow, and unchanged height, ink, and transparent
  backgrounds at desktop/mobile widths and under reduced motion.
- Confirm each narrative section has exactly one closing divider after its
  final content, with none attached to the top of its header. Check final
  sections as well as boundaries before the next header.
- Test carousel keyboard/buttons and endpoint states, dialog opening and
  dismissal (Close and Escape), return focus, visible focus, image loading,
  footer alignment, overflow, and no-JavaScript fallbacks when affected.
- Confirm headings, placeholder labels, and author instructions exactly
  match their intended roles. Do not claim a pending prototype is functional.
