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
- A **section header** is `SectionHeading as="h3"`, such as "Current pain
  points": an eyebrow/title pair with ocean-blue ink on off-white. It has no
  top rule or extra top padding.
- A **section** is the narrative from one section header to the next, or to
  the end of its chapter/page. It can span several layout Section components
  and contain several feature or pain-point callout headers. Do not confuse these
  narrative boundaries with every layout Section wrapper.
- A **callout** is content in a card, not an eyebrow/title pair. Differentiator,
  enhancement, and opportunity callouts use InsightCard. All InsightCard
  variants use the shared light-sand fill and dark-sand text, icons, links,
  focus, and border. Keep nested pain/opportunity pills red/green. Statistic
  and pending-media callouts retain their existing blue treatment; the beige
  treatment applies only to InsightCard.
- A **callout header** is a FeatureHeading eyebrow/title pair. Product features use
  the default "Feature highlight" label; pain points use `label="Pain point"`.
  The redesign's feature and pain-point titles are unnumbered and use
  `variant="m"`; pain points keep `as="h4"` below their section header.

## Spacing and section endings

- Measure external header spacing in surrounding body-text line-heights,
  using `--space-callout` (2x) and `--space-chapter` (4x). Section headers and
  callout headers have exactly 2x above and below. Chapter headings have 4x above
  and 2x below. Keep the existing internal eyebrow/title gap and chapter art.
- ProjectLayout's `project-content` and shared flow rules prevent Section
  padding from stacking with header margins. Preserve collapsing margins:
  adjoining header gaps use the larger required gap, not their sum. Do not
  add spacer elements, duplicate gutters, or page-specific margin fixes.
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
- Use `introLayout: hero-first`, as the reference does. Only supply author-approved
  descriptions, images, roles, skills, tools, dates, and collaborators.
  Leave unknown optional metadata out; never borrow another project's details.
- Labeled project metadata groups use the shared sand color pair: dark-beige
  titles, pill text, and borders with light-beige pill fills. Apply this to Role,
  Tools, Skills, and any supplied Timeline or Collaborators. Homepage skill pills
  share the same pair; surrounding project-card text keeps its existing ink.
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
- A concise case-study contents nav should link to the page's actual
  chapter IDs. Do not add back buttons or unrelated page redesigns.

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
  images or already-framed originals. Never build another carousel.
- Use ReferenceGallery for small, single-row reference thumbnails that
  expand into an accessible modal. Its no-JavaScript links open originals.
  Put a card's comparison gallery in InsightCard's named `media` slot, as with
  the Heidi patient-page reference. Keep its existing thumbnail size and focus
  padding, right-aligned beside the copy on desktop and below it on mobile.
  Use `showTitle={false}` when the copy already introduces the example.
  "Examples" titles and thumbnail borders use dark beige. The overlay uses a
  dark-beige backdrop at 80% opacity with just the unchanged original image:
  no solid dialog fill or border. Dismissal is a white X icon with no button
  fill or border, retaining its accessible 48px target and white keyboard focus.
  Use the documented component-local white close-ink exception; keep thumbnail
  focus dark beige and do not recolor the backdrop ocean blue.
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
- Wrap differentiator and enhancement entries in InsightCard and put any existing InsightPill
  in its named `pill` slot. Each card automatically starts with its bold singular
  "Differentiator" or "Enhancement" title, then content, then any pill. Do not add
  separate plural group headings. Keep an 8px (`--space-2`) gap between every
  InsightCard title and its following content. Leave untagged entries untagged. Cards keep the
  annotation beneath the copy at every viewport size, aligned to the text's
  left edge after the icon, with the shared card gap.
  The default differentiator variant has a decorative left sparkle; use
  `variant="enhancement"` for enhancements with an upward-arrow icon.
- Group each pain point's opportunities in one `InsightCard variant="opportunity"`.
  This uses the same shared beige/dark-beige pair as other InsightCards and
  an upward-arrow icon.
  Put the bold title "Opportunities to improve" inside the card, followed by
  the opportunities as a list. The template has three cards containing two,
  two, and one opportunities respectively. Preserve all supplied copy.
- Keep media lists typed in a nearby content module when that improves
  readability; content stays in MDX, not a bespoke rendering framework.
- New exceptions or APIs need a demonstrated use and documentation in
  their owning guide. Keep pages static without React or new dependencies.

## Verify

- Run `npm run validate` and the relevant production build.
- Check the new route and home listing at `/` and a repository subpath,
  including mobile and desktop widths.
- Measure actual gaps around headers in the browser, including across layout
  Section boundaries and nested flow wrappers. Verify 2x/2x callout-header and section
  header spacing and 4x/2x chapter spacing without added Section padding.
- Confirm each narrative section has exactly one closing divider after its
  final content, with none attached to the top of its header. Check final
  sections as well as boundaries before the next header.
- Test carousel keyboard/buttons and endpoint states, dialog opening and
  dismissal (Close and Escape), return focus, visible focus, image loading,
  footer alignment, overflow, and no-JavaScript fallbacks when affected.
- Confirm headings, placeholder labels, and author instructions exactly
  match their intended roles. Do not claim a pending prototype is functional.
