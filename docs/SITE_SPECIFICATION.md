# Site specification

**Status:** Ratified  
**Ratified:** 2026-12-09  
**Companion:** [Portfolio constitution](constitution.md)

## 1. Purpose and boundaries

Provide a static UX/product design and creative portfolio that makes approved
work easy to discover, understand, and inspect at its original media quality.
The experience is calm, editorial, image-forward, and inspired by Cape Cod
dunes and beach.

Readers should be able to:

1. Discover selected projects from the homepage.
2. Read a project narrative and inspect its screenshots, references, and videos.
3. Explore the separate Other collection and approved interests.
4. Visit About without mistaking unfinished biography or contact copy for facts.
5. Navigate and read using a keyboard, a narrow screen, or reduced motion.

This specification consolidates current scope and required behavior. Acceptance
criteria are requirements, not a claim that every browser or assistive technology
has been certified. Detailed APIs and artwork geometry remain in the owning guides.

### Out of scope without further approval

- Authentication, accounts, databases, server-side application features, or a CMS.
- Commerce, comments, a contact-form backend, or invented contact destinations.
- A separate Work listing, unrelated redesigns, or fabricated portfolio entries.
- Related-project UI, provider embeds, analytics, or other new external services.
- New claims, outcomes, projects, and media selected solely to fill gaps.

## 2. Information architecture

Paths below are relative to the configured site base. For repository hosting,
prepend the base once, for example `/Portfolio/projects/dragon-copilot-redesign/`.

| Route             | Page and responsibility                                                     |
| ----------------- | --------------------------------------------------------------------------- |
| `/`               | Home: introduction and published, featured project listing                  |
| `/creative/`      | Other: illustrated interests map and published creative collection          |
| `/about/`         | Approved portrait, explicitly unfinished biography, and contact placeholder |
| `/projects/<id>/` | Static project page generated from published MDX                            |
| `/robots.txt`     | Robots output using the configured deployment URL                           |

The build also generates sitemap output. There is no separate Work page.
Keep the `/creative/` route and internal `creative` category while displaying
the page name **Other**.

Current published project routes:

| Project                 | Route                                |
| ----------------------- | ------------------------------------ |
| Dragon Admin Center     | `/projects/dragon-admin-center/`     |
| Dragon Copilot Redesign | `/projects/dragon-copilot-redesign/` |
| Listening Parties       | `/projects/listening-parties/`       |
| eat!                    | `/projects/eat/`                     |
| ReXplore                | `/projects/rexplore/`                |

### Shared shell

- The brand links home. Primary navigation contains Other and About, with a
  semantic current-page state where applicable. Do not add back buttons.
- Every page has a skip link, header, main landmark, and shared footer.
- The default footer uses the dune-green pair and decorative grass artwork.
  Other retains its documented full-page parchment/sepia exception.
- Document titles use the shared brand suffix. Titles, descriptions, canonical
  URLs, Open Graph/Twitter metadata, and social images are generated consistently.
  Projects use their approved thumbnail for social imagery.

## 3. Page requirements

### Home

- Present the approved TideGreeting introduction followed by Selected work.
- List entries that are both published and featured, sorted by `order` and then
  title. Do not infer publication or feature status from the existence of media.
- Use one project per row. From the shared tablet breakpoint, pair image and
  details in equal-width columns; stack them on mobile.
- Show the complete thumbnail, supplied category/year, project title,
  description, and supplied skills. Skill pills use the shared beige treatment.
- End the main content after Selected work, without a closing promotional section.
- Keep the tide isolated to the introduction and its documented boundary above
  the work heading. Navigation remains real, clickable, and unobscured on focus.
- Honor reduced motion, Escape-to-stop, hidden-tab and offscreen scheduling,
  and a static no-JavaScript fallback. Exact animation timing and artwork rules
  belong in [Design system](DESIGN_SYSTEM.md).

### Other

- Open with the existing original, static map of author-approved interests.
- Preserve the full-page parchment/sepia palette and Georgia typography.
- Do not invent destinations or make decorative landmarks imply working links.
- Follow the map with published entries in the `creative` category.
  When empty, show the existing honest empty state rather than invented projects.

### About

- Use the approved circular portrait and existing responsive composition.
- Preserve the sky-blue/sunset-pink introduction and shared coastal footer.
- Keep biography and contact copy visibly provisional until the author supplies
  replacements. Do not invent identity details, achievements, or contact links.

### Project pages

- Generate published projects through the shared ProjectLayout, not private page
  templates. The layout owns the single h1, introduction, hero, and metadata.
- Support the existing standard introduction and hero-first variant. Use the
  hero-first composition as the shared case-study reference.
- Omit empty metadata groups. Role, Tools, Skills, and other supplied pill-group
  titles, pill text, and borders use dark beige with light-beige fills.
- Let MDX compose narrative Sections and shared media components. Preserve
  author-approved order and stable heading anchors.
- Use full-width content with shared responsive gutters, not private reading-width
  caps or repeated nested padding.

## 4. Visual language and layout

### Shared system

- Consume the existing semantic tokens and complete light-surface/dark-ink color
  pairs. Do not introduce page-local colors or arbitrary spacing.
- Use warm off-white and the original sand grain for the default canvas, ocean
  ink for ordinary text, and the documented sand treatment for callouts and pills.
- Use Georgia for page/chapter/project titles and shared header links; use
  system sans-serif for section headers, callout headers, labels, and body copy.
- Preserve documented homepage lettering, tide artwork, About, and Other
  exceptions rather than generalizing them to unrelated pages.
- Use the shared 48rem and 72rem layout breakpoints where relevant. Content must
  wrap without horizontal page overflow.

### Heading terminology and rhythm

| Element         | Meaning                                                                        | Space above / below                      |
| --------------- | ------------------------------------------------------------------------------ | ---------------------------------------- |
| Chapter heading | `SectionHeading` h2 with numbered eyebrow and pale-blue wave artwork           | 4 / 2 body-text line-heights             |
| Section header  | `SectionHeading` h3, ocean-blue eyebrow/title pair without a top rule          | 2 / 2 body-text line-heights             |
| Callout header  | `FeatureHeading` eyebrow/title pair, including feature and pain-point headings | 2 / 2 body-text line-heights             |
| Callout         | Content inside an InsightCard, not an eyebrow/title pair                       | Existing card and surrounding flow rules |

Use `--space-chapter` and `--space-callout`; adjacent heading margins share the
larger gap rather than stacking. Preserve the existing internal eyebrow/title gap.

A narrative section extends between section headers and may span several layout
Sections. Put one SectionDivider after its final content, including the final
section of a chapter/page. The divider has two body-text line-heights above it.
Do not add rules above section headers or after each individual pain-point header.

### Callouts

- Stacked feature highlights place existing introductory blue prose above their
  hero media and keep enhancement/differentiator cards below it. Preserve all
  paragraphs and use DOM order rather than CSS reordering; do not invent a missing
  introduction or change documented side-by-side layouts.
- InsightCard differentiators, enhancements, and opportunities use light-beige
  fill and dark-beige text, icons, borders, links, and focus styling.
- Each differentiator/enhancement card begins with its bold singular category
  title, then content, then any existing annotation pill. Do not render separate
  plural Differentiators or Enhancements headings.
- The title-to-content gap and content-to-pill gap are each 8px (`--space-2`).
  Align pills with the copy after the decorative icon at every viewport width.
- Preserve red pain-point and green opportunity pills with explicit labels.
  Entries without annotations must not gain invented ones.
- Group each pain point's opportunities in one card with the bold internal title
  **Opportunities to improve**. The redesign keeps all five opportunities in
  three lists containing two, two, and one items.
- Statistic and pending-media callouts retain their existing blue treatment.

Detailed tokens, contrast rules, and exceptions:
[Design system](DESIGN_SYSTEM.md).

## 5. Media and interaction requirements

### Images and galleries

- Publish only approved originals with descriptive alternatives and intrinsic
  dimensions. Preserve proportions without resizing, lossy conversion, or
  unintended cropping; the About portrait's circular crop is intentional.
- Load hero imagery eagerly and ordinary lower-page images lazily. Original
  quality takes precedence over smaller downloads; do not claim a performance
  budget that has not been measured and approved.
- Use ResponsiveImage, ImageCarousel, and ComputerFrame rather than duplicates.
  Do not add another laptop frame to an original that is already framed.
- Carousels support touch, keyboard navigation, visible endpoint states, and
  appropriate labels. With one slide, omit redundant controls.

### Example overlays

- ReferenceGallery shows small thumbnails with beige titles and borders.
- Opening an example places only the original image over an 80%-opaque
  dark-beige backdrop. Do not add a solid dialog panel or border.
- Dismiss with a white X icon, Escape, or backdrop activation. The X has no
  fill/border and retains its accessible 48px target and visible keyboard focus.
- While open, neither the page nor dialog scrolls or shows a scrollbar; reserve
  no scrollbar gutter. Closing restores focus, scrolling, and the original
  page position. Removing an open gallery must also release the scroll lock.
- Without JavaScript, thumbnail links still open their originals.

### Framed screens and videos

- ComputerFrame owns the laptop artwork, measured screen opening, and shared
  DesktopFooter. Keep footer artwork decorative, static, and noninteractive.
- Use the shared static SVG recreation of the original laptop, preserving its
  proportions, rounded black lid, camera, glass highlight, silver base, and
  transparent screen opening. Do not add frame motion or embed the raster artwork.
- Fit all screen content without distortion or cropping. The footer remains
  visible and absorbs unused height rather than leaving a gap above it.
- Framed videos use approved original URLs and native width/height, play muted
  and inline, and loop indefinitely without visible video controls, custom
  playback buttons, or captions.
- Respect reduced motion, including preference changes. Escape pauses playback;
  its accessible description announces the shortcut. Without JavaScript the
  framed video remains still. Blocked playback is logged, not reported as success.
- The redesign's Chat, Patients, Patient page, and Tasks sections use their approved local
  videos in this shared composition. Do not restore their media placeholders.

### Callout video previews

- Enhancement/differentiator cards can place VideoPreview in their named `media`
  slot: a small framed freeze-frame thumbnail on the right, stacking below copy
  and pills on narrow screens. Cards without media remain unchanged.
- Use a lossless still at the original video's dimensions, framed through the
  shared ComputerFrame/Footer. Never autoplay the thumbnail.
- Overlay a large translucent dark-sand brown circle and a solid white play
  triangle with visibly rounded corners. Keep
  a descriptive keyboard-accessible trigger and paired visible focus.
- Activation opens the shared fullscreen MediaOverlay with the same backdrop,
  transparent panel, white X, focus behavior, and scrollbar-free lock as examples.
  Keep the expanded video framed and fit it to both viewport dimensions.
- Start the muted, inline, control-free loop immediately on explicit activation,
  including under reduced motion. Switching to reduced motion pauses playback.
  Closed dialogs do not autoplay or preload; every dismissal stops/resets playback.
- Reopening starts from the beginning. Without JavaScript or on modified
  activation, the thumbnail links to the original file. Log playback failures and
  show a readable notice with a file link rather than silently failing.
- The two Chat enhancements use approved ChatMini.mp4 and PatientContext.mp4
  respectively, each with a lossless first-frame poster. The second card covers
  context, tools, and cross-patient chat together; retain the separate main
  Chat video composition.
- The Chat differentiator uses approved AddPrompt.mp4 with its lossless
  first-frame poster in the same framed preview and overlay composition.

### Standalone videos

- Keep native controls and a poster; do not apply framed-video autoplay/looping
  rules to standalone content videos.
- Supply captions/transcripts for speech as required by the content guide.
  Captionless visual demonstrations need equivalent explanatory text.
- Decorative standalone loops retain their explicit pause/play control and
  reduced-motion handling.

Component APIs and approved asset records remain in
[Components](COMPONENTS.md), [Content guide](CONTENT_GUIDE.md), and the
[computer-frame skill](../.github/skills/computer-frame/SKILL.md).

## 6. Content model and publication

The typed project schema requires title, description, category, and a thumbnail
with alternative text. It supports approved hero media, introduction variant,
tags/skills, feature/publication flags, ordering, dates/year, roles, timeline,
collaborators, tools, related-project IDs, and a demonstration flag.

- New entries default to unpublished; only `published: true` entries appear in
  public project routes and listings. Unpublished entries must not enter the sitemap.
- A project ID determines its route. Preserve existing public URLs and anchors.
- Normalize a role string or array to separate role values.
- Sort by numeric order, then title. Do not infer chronology from display order.
- Keep missing-media labels explicit. Design concepts are not automatically
  demonstration projects, and a pending embed is not a functional prototype.
- Related-project IDs do not imply that a related-project interface exists.

See the [schema](../src/content.config.ts) and
[Content guide](CONTENT_GUIDE.md) for exact fields and authoring instructions.

## 7. Technical and delivery requirements

- Generate static HTML with Astro, strict TypeScript, MDX, and Content Collections.
  Use native custom elements only where interaction needs them; no React or
  application backend is required.
- Keep design tokens in the shared stylesheet and compose existing layout,
  typography, media, and portfolio components.
- Use shared routing helpers for internal paths and public media. Imported assets
  keep their existing build prefix rather than receiving it twice.
- Treat `SITE_URL` as the deployment origin and `BASE_PATH` as `/` or a repository
  subpath. Invalid hosting configuration must fail explicitly.
- Support static GitHub Pages delivery and a future custom domain without
  component rewrites. Preserve trailing-slash routes.
- CI validates and builds pull requests without deployment. Main-branch pushes
  and manual deployment runs use Pages-provided hosting configuration.
- Keep local-only default URLs out of a production release. The presence of a
  workflow does not establish that Pages or a live deployment is configured.

## 8. Acceptance and verification

For implementation changes, run `npm run validate` and the relevant production
build. Validation covers formatting, CSS/token lint, Astro/TypeScript checks,
and the existing focused tests. Use the smallest relevant additional checks.

Verify affected routes at root and a repository subpath, including representative
desktop (1440px) and mobile (390px) widths. These are check points, not fixed
layout sizes; narrower screens, zoom, and long text must remain usable.

| Area                | Acceptance evidence                                                                                                                                    |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Discovery           | Featured published projects link to their generated pages; Other filters creative content and has an honest empty state                                |
| Publication         | An unpublished entry is absent from listings, its generated route, and sitemap output                                                                  |
| Navigation and SEO  | Internal links, direct page loads, media, canonical/social URLs, sitemap, and robots resolve under both hosting modes                                  |
| Responsive layout   | No horizontal page overflow, duplicated gutters, cropped thumbnails, or unintended content-order changes                                               |
| Heading rhythm      | Rendered gaps match 4x/2x chapter and 2x/2x section/callout-header rules, with no stacked Section padding                                              |
| Section endings     | One closing divider follows each complete narrative section, including the final one                                                                   |
| Callouts            | Singular bold titles, 8px internal gaps, correct beige pairing, preserved annotations, and mobile pill alignment                                       |
| Examples            | Image-only overlay, white X, all dismissal paths, focus restoration, no open-view scrolling/scrollbar/gutter, and restored page position               |
| Frames and video    | Visible proportional footer, preserved media fit, actual playback and loop restart, muted/control-free framed video, and unchanged standalone controls |
| Motion and fallback | Reduced-motion changes, Escape behavior, no-JavaScript reading/navigation, and original-image link fallback                                            |
| Accessibility       | Keyboard operation, skip link, heading order, alternatives, focus visibility, contrast, and appropriate dialog behavior                                |
| Delivery            | Successful static build using intended hosting configuration; no deployment claim without deployment evidence                                          |

Documentation-only changes do not require a site build unless documentation
tests exist. Check their formatting and links. Passing these checks does not
replace a complete manual assistive-technology or browser-compatibility review.

## 9. Known boundaries and pending decisions

- About biography and contact information remain placeholders pending author copy.
- The redesign still contains explicit placeholders for the prototype, prompt
  insertion, section-template application, and workflows.
- No published creative entries currently populate Other's project collection.
- Related-project presentation and third-party embeds remain unimplemented.
- Production hosting/domain configuration, real-media performance budgets,
  comprehensive assistive-technology testing, and speech-caption accuracy require
  separate confirmation; this specification makes no completion claim for them.

Future changes follow the [constitution's amendment process](constitution.md#governance-and-amendments).
Keep the [page-layout skill](../.github/skills/project-page-layout/SKILL.md)
and owning guides synchronized when shared visual or interaction rules change.
