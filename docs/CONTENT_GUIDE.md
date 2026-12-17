# Content guide

## Adding a project

Create `src/content/projects/my-project.mdx` and approved assets under `src/assets/`. The filename is the route slug; no new page component is needed.

```mdx
---
title: "Author-supplied title"
description: "A concise, factual summary."
category: "work"
thumbnail:
  src: "../../assets/placeholder.svg"
  alt: "Describe the actual image, not its filename."
featured: false
published: false
order: 10
tags: ["Product design"]
---

import Section from "../../components/layout/Section.astro";
import ResponsiveImage from "../../components/media/ResponsiveImage.astro";
import image from "../../assets/placeholder.svg";

<Section>
  ## Context

Write the actual project narrative here.

</Section>

<Section>
  <ResponsiveImage
    src={image}
    alt="Describe the actual image."
    caption="Optional caption."
  />
</Section>
```

The validated schema supports title, description, category (`work` or `creative`), thumbnail, optional heroMedia (image or video), tags, featured, published, order, date, year, role, timeline, collaborators, tools, relatedProjects, and placeholder. Metadata is optional unless explicitly required by the schema. Do not invent values to fill empty fields.

`role` accepts a single string or an array of separate roles. Use an array
for multiple role pills, such as `role: ["Product designer", "Developer"]`.
Skills use `tags`; homepage project rows display the same supplied skills.

Use the optional quoted `year` field for an author-supplied year (`"2023"`) or range (`"2022 - 2026"`), independently of the exact `date` or project-page `timeline`. Work-card eyebrows display `UX Design` followed by a bullet and the year when supplied; creative cards retain `Other`. The Sample visual study demonstration entry has been removed from listings and generated routes.

All projects place the title, description, and labeled Role, Tools, and Skills
(`tags`) pill groups in the left column, with hero media to the right from the
shared tablet breakpoint. Optional Timeline and Collaborators follow the skills;
empty fields produce no group. Mobile stacks the text and metadata before the
hero, and projects without hero media use a single full-width copy column.
`introLayout` defaults to `standard`; the existing `hero-first` value only
omits the category label. Both values use this shared composition, and
demonstration warnings remain visible.

Use lowercase, hyphenated filenames. Dates use ISO form. Listings sort by order then title. `published: false` is the default and removes a project from all public routes/listings. `placeholder: true` visibly labels demonstration content.

Optional image hero:

```yaml
heroMedia:
  type: image
  src: "../../assets/placeholder.svg"
  alt: "Describe the hero."
```

Optional video hero:

```yaml
heroMedia:
  type: video
  src: "https://approved-host.example/clip.mp4"
  poster: "../../assets/placeholder.svg"
  label: "Describe the video."
  captions: "https://approved-host.example/clip-en.vtt"
  transcript: "https://approved-host.example/transcript"
```

`relatedProjects` reserves IDs for future related-project UI; no links are generated from it yet.

## Images

Import the highest-resolution approved originals. `ResponsiveImage` serves the original file at its full source resolution on every device, without resizing, lossy conversion, or smaller `srcset` candidates. Astro copies imported files into the static output; CSS still scales their display responsively, and source width/height reserve layout space. SVGs remain vectors. Project social images and video posters also use their original files. This quality-first policy intentionally increases mobile bandwidth and download time; lazy loading remains enabled below the hero. It cannot restore detail missing from a low-resolution source or an already-compressed original. Use meaningful alt text; use `alt=""` only for decorative imagery. Captions and credits are separate from alternatives.

Set `priority` only for important above-the-fold imagery. Project-card thumbnails always show the complete image at the grid-column width; their height follows the natural aspect ratio. Do not crop thumbnails or vary their width based on image proportions. Project media also preserves its natural aspect ratio unless an author intentionally selects a crop. Keep originals imported from `src/assets/` rather than duplicating them in `public/`.

Existing root media folders are source material, not approval to publish. Select assets with the owner first.

The closing ComputerFrame with `src/assets/DrC/DrCVision/DrCVisionHome.png`
has been removed from DAC. Its approved assets and shared components remain
available for future use. The owner-approved `src/assets/desktop-footer.png` supplies the
shared desktop taskbar beneath every framed screenshot. It is the unchanged
2490 x 73 pasted image, including its static weather, apps, clock, and date.
Replace this shared asset to update all footers; do not create per-page copies.
The active frame is the shared static `src/assets/computer-frame.svg`, recreated
from `src/assets/ComputerFrame.png` with the same canvas and screen opening.
Keep the PNG as a reference and the screen/footer originals unchanged; do not
reintroduce the raster frame or duplicate its vector artwork per page.
The separate redesign project
uses the additional DrC assets selected for that case study below.

The About biography uses the owner-approved `src/assets/Random/Profile.jpg`
original, eagerly loaded through ResponsiveImage with its source dimensions.
Its square composition is intentionally framed as a circle using CSS, without
re-encoding the source. No additional assets from Random are approved by this selection.
Biography and contact copy remain explicitly placeholder content.
The author-supplied interests Gargoyle Lounge, Photography, Music, and Art
appear as static landmarks on an original SVG map on Other (`/creative/`).
The gargoyle sits on a stool; the other symbols are a camera, lyre, and
artist's palette. These are illustrations, not published personal source media.
No destination links, lounge details, or additional biography are implied.

## Videos

Use `VideoPlayer` in MDX with `src`, imported `poster`, and `label`. For content videos with speech, supply a WebVTT `captions` URL and a `transcript` link; check accuracy and keyboard playback. Captionless videos still need an equivalent textual description.

Public video/track URLs such as `/media/clip.mp4` are resolved through the configured base path by the component. Absolute HTTPS URLs remain external. Use approved YouTube/Vimeo links for now; provider-specific embeds are deferred.

Approved local videos can also be imported from `src/assets/` with `?url`
and passed to VideoPlayer. The URL resolver preserves Vite's existing
deployment prefix instead of adding it twice.

Decorative videos require `decorative`, are muted/looping/inline, expose a pause/play button, and stop under reduced motion; they must not convey information unavailable in adjacent text. They remain static posters without JavaScript. External videos with caption tracks require the media host to allow cross-origin access. Keep local files small and use external hosting for large video. Do not rely on Git LFS for GitHub Pages delivery.

Videos inside ComputerFrame instead use its `type="video"` API with an imported
`?url`, native `width`/`height`, and descriptive `alt`. They play muted and inline,
loop indefinitely, and have no visible video controls or captions. Reduced
motion and Escape pause playback; without JavaScript they remain still.
Keep standalone VideoPlayer controls unchanged. The redesign's Chat placeholder
is replaced with the approved `src/assets/DrC/DrCVision/Chat/Chat.mp4` replacement
(2494 x 1474), retaining its shared desktop footer and adjacent explanatory copy.
The Patients placeholder uses the approved
`src/assets/DrC/DrCVision/PatientsPage.mp4` original (2494 x 1474) with the same
framing and playback behavior.
The individual Patient page hero uses the approved
`src/assets/DrC/DrCVision/Patient/PatientPage.png` original through ComputerFrame,
not the earlier PatientPage video. It is distinct from the Patients list video.
The Tasks placeholder likewise uses the approved
`src/assets/DrC/DrCVision/Tasks.mp4` original (2494 x 1474).

For an enhancement/differentiator clip, put VideoPreview in InsightCard's named
`media` slot with the approved `?url` import, an imported `poster`, and a descriptive
`label`. Extract a lossless, native-size still from the same recording for the
poster; do not capture a scaled laptop composition or re-encode the video.
The thumbnail stays still inside ComputerFrame with a translucent dark-sand brown
play circle and white triangle; activating
it opens the shared fullscreen media overlay and immediately starts the framed,
muted, control-free loop. Dismissal stops/resets playback. Reduced motion prevents
unrequested animation but does not prevent explicit activation. Without JavaScript
the thumbnail links directly to the original clip. Expanded image and video
views share an ocean-blue backdrop at 80% opacity with white close controls;
ReferenceGallery's Examples labels, thumbnail borders, and focus also use ocean blue.
The first Chat enhancement uses the approved
`src/assets/DrC/DrCVision/Chat/ChatMini.mp4` original (2496 x 1476) and
`ChatMiniPoster.png`, its lossless first frame. The second Chat enhancement uses
the approved `src/assets/DrC/DrCVision/Chat/PatientContext.mp4` original
(2496 x 1474) and its lossless first frame, `PatientContextPoster.png`.
This card covers context, tools, and cross-patient chat together, without a
separate third enhancement. The Chat differentiator uses the approved
`src/assets/DrC/DrCVision/Chat/AddPrompt.mp4` original (2494 x 1474) with
`AddPromptPoster.png`, its lossless first frame.
The main Chat video remains a separate framed composition;
other cards do not gain videos until supplied and approved.
The Homepage differentiator uses the approved `Home/HomeLinks.mp4` original
(2494 x 1474), with its native-size lossless first frame, `HomeLinksPoster.png`,
through VideoPreview without replacing the Homepage hero.
The two Patients enhancements use approved originals from
`src/assets/DrC/DrCVision/Patients`: `PatientDisclosure.mp4` (2494 x 1472)
for progressive disclosure, followed by `FilteringAndSorting.mp4` (2494 x 1474)
for filtering and sorting. Their native-size, lossless first frames are
`PatientDisclosurePoster.png` and `FilteringAndSortingPoster.png`. Both use
VideoPreview in the existing card media slot without changing the Patients hero.
The Patients needs-attention differentiator uses the approved
`Patients/NeedsAttention.png` original in ReferenceGallery with `framed` and
`showTitle={false}`, keeping its laptop thumbnail expandable.
On the individual Patient page, the documentation/context enhancement uses the
approved `Patient/PatientContext.png` original in ReferenceGallery with `framed`
and `showTitle={false}` in its `media` slot. Card stills retain the shared
ComputerFrame thumbnail and desktop footer, with activation opening the
unchanged screenshot original in the existing modal. The tasks/workflows
enhancement uses `Patient/TasksAndWorkflows.mp4`
(2494 x 1472) through VideoPreview, with its native-size lossless first frame,
`TasksAndWorkflowsPoster.png`. Both retain the shared laptop and desktop footer;
the Patient page hero remains unchanged.
The Templates differentiator uses `Patient/SectionTemplate.mp4` (2494 x 1474)
in the same framed VideoPreview treatment, with its native-size lossless first
frame, `SectionTemplatePoster.png`. This replaces the pending section-template
media callout; the Templates hero and the differentiator's copy/pill stay intact.
The Workflows section replaces its pending-media callout with the approved
`Workflows/Workflows.mp4` original (2494 x 1474) in ComputerFrame, using the
shared muted, inline, control-free loop. Its differentiator uses
`Workflows/FollowMe.mp4` (2494 x 1474) through VideoPreview, with its native-size,
lossless first frame, `FollowMePoster.png`. The differentiator's supplied copy
and its position before the enhancement remain unchanged.
The natural-language workflow enhancement uses `Workflows/NewWorkflow.mp4`
(2494 x 1474) through the same VideoPreview treatment, with its native-size,
lossless first frame, `NewWorkflowPoster.png`. Its supplied copy and pain-point
pill are preserved.

## Flexible storytelling

Compose Markdown headings/text and reusable Sections/media in MDX. Sections fill the available page width with shared side padding; use `width="full"` only for an intentional unpadded, full-bleed composition. Do not add private reading-width caps or duplicate gutters inside a Section. Do not insert an extra h1; the project layout owns it. Add shared sections/galleries only when real storytelling needs them, then document their API.

For a long case study, `SectionHeading` distinguishes chapters with a pale-blue wave motif behind blue text and section headers with ocean-blue text and no top rule. Place chapter headings directly inside `Section` with `slot="heading"` so the artwork reaches the viewport edges while title text and body media retain their shared gutters. Keep section headers in the default content slot. Supply a stable `id` when replacing a Markdown heading so existing fragment links still work; the same id also keeps the decorative wave form stable across builds. Every chapter wave has the same shared height, with organic, uneven swells and gently gathering strands. Its id subtly varies the actual contours rather than just shifting one repeated pattern; no per-page artwork props or runtime randomness are needed. Existing `tone` values remain accepted, but chapter styling consistently uses the blue pairing. Dragon Admin Center keeps its three chapter anchors, uses `FeatureHeading` for consistent titles and "Feature highlight" eyebrows on all four features, numbers four process steps, and separates the audit, design-system, GA-design, and customer-interaction content into individual Sections. Its environment picker uses `FeatureHighlight` for a media-left, introduction-right composition with the solution spanning the full content width below. Mobile reading order remains introduction, media, then solution. The supplied narrative and image sequence are preserved.

Use `SectionDivider` after the complete narrative belonging to each section
header, not after each layout Section wrapper or callout header. Include the final
section's divider. Section headers and callout headers both have two body-text
line-heights above and one below; chapters retain four above and two below.
Use the same lower gap before prose, media, or a nested flow wrapper.
Dragon Copilot Redesign
is the layout template. Keep the shared
[page-layout skill](../.github/skills/project-page-layout/SKILL.md) and owning
guides synchronized with approved changes to its layout styling.

All four Dragon Admin Center feature callout headers use FeatureHeading's
standard medium (`m`) default, matching Dragon Copilot Redesign. This includes
Environment picker inside FeatureHighlight; preserve its side-by-side layout.
Keep chapter and process section headings at their existing semantic levels.

Markdown h2 titles inherit the shared Georgia serif style; h3/h4 subheadings use medium-weight system sans-serif. Do not select heading levels just to change appearance. Component-based intro subtitles use `<Text variant="subtitle">` and remain clean sans-serif, like paragraphs, captions, labels, and metadata. Optional `Heading` tones use accessible coastal inks; their older color names are retained for compatibility, not literal pink or violet styling.

Use `IconList` with typed `{ title, description }` items for goal lists across the site.
Its default goal icon is the official Fluent Target Arrow in ocean blue;
`icon="pin"` wraps each Overview pain-point h4 title in a red
`InsightPill size="heading"` with the official Fluent Pin.
Do not draw replacement icons or restyle unrelated bullet lists. Keep approved
wording unchanged, omitting terminal periods from all DrC bullet items,
including goals and pain points. In DrC's Overview, goals and pain points each
form a responsive three-column grid. Each item has a concise h4 title matching
the opportunity-type titles and a short non-italic body description directly beneath
it, separated by an 8px (`--space-2`) gap. Summarize the existing case study rather than inventing claims or outcomes.
Keep Goals and Pain points as unchanged h3 headings at their original size.
Group the three opportunity types in the existing responsive
`project-grid project-grid--three`, preserving each type's heading, italic
introduction, and items. Wrap each title and italic introduction together without
changing their wording. Wrap the differentiate, enhance, and emphasize h4 titles
in green `InsightPill size="heading"` components with the matching `opportunity` prop.
Keep the existing italic paragraph beneath and outside the pill and h4.
Wrap the h4 and paragraph in `opportunity-intro` to retain green description text.
The larger pills preserve the existing 20px heading text and use 24px Fluent icons;
do not apply caption typography or change Goals. Keep the title/introduction wrapper without
`flow`; `opportunity-intro` supplies an 8px gap below the heading. Retain the normal flow gap before the
list. It uses three columns on desktop, two on tablet, and one on mobile.
Goals, Pain points, and Opportunities all have a 48px shared-token gap between
their h3 section title and their grid. Keep the existing h3 title sizes unchanged.

Listening Parties, eat!, and ReXplore also use slotted `SectionHeading` chapter
headers for their existing media sections, matching DAC's full-width wave artwork.
Keep their existing section titles, anchor IDs, media, and presentation order.

## Solution carousels

### Dragon Copilot Redesign

Dragon Copilot Redesign is published at `/projects/dragon-copilot-redesign/`
and featured after DAC. The author's Medium draft (`a41b81a188e8`) supplies
the narrative; the approved chapter order is Overview, Prototype, The product,
and The process.
It reuses DAC's hero-first introduction, full-width chapter waves, feature
headings, numbered process headings, gutters, and section rhythm.
Its CaseStudyContents navigation sits above Overview and links to all four
chapters in order: Overview, Prototype, The product, and The process.
Overview is chapter 01 and Prototype is chapter 02; preserve their existing anchors.
Keep this navigation outside Overview and use native fragment links.
Its shared horizontal rail places each chapter label below a decorative moon,
growing in equal illuminated-area increments from a thin crescent to a full
circle. Do not add numbers or a colored inline TOC panel. Its native enhancement
tracks the viewed chapter and collapses the rail into a floating pill at the
viewport top. All inline chapters are fully opaque; only the pill fades inactive
chapters. Hover or keyboard focus expands its labels;
native chapter links remain usable without JavaScript.
Its nine product feature titles are unnumbered and use FeatureHeading's medium
variant to match the Overview h3 subheaders.
The eight features with introductory blurbs place that blue prose above their
hero media, between the feature heading and the image, video, or placeholder.
Both Patients introductory paragraphs stay together above its video; supporting
media placeholders and cards follow the introduction. Navigation has no supplied
blurb, so its carousel remains directly after its heading.
The approved `src/assets/DrC/DrCSplash.png` original supplies both its thumbnail
and hero, preserving the complete already-framed splash composition without
adding another laptop frame. Its approved hero-footer metadata is Product
Designer; tools GitHub Copilot, VS Code, React, and TypeScript; and skills
UX/UI Design, UX Research, Design Systems, and Spec-Driven Development.
The shared layout renders these as labeled blue pill groups beneath the description,
using the shared ocean-blue ink and pale sky-blue fills;
skills also appear on its homepage card. Dates remain unspecified.
It is an actual design concept, not a fabricated
demonstration project; only missing media is labeled as placeholder content.

`src/content/dragon-copilot-redesign-media.ts` owns ordered local originals
and alternatives from `src/assets/DrC/DrCVision`, `Audit`, and the author-added
`DrCinspo` folder. Product screenshots use ComputerFrame. The Heidi patient-page
comparison uses a bordered ReferenceGallery thumbnail in its differentiator's
named `media` slot, aligned at the right end like video thumbnails and stacked
below the copy on mobile. It keeps the shared full-size overlay rather than a laptop frame. Its
`showTitle={false}` omits the "Examples" label already contextualized by the copy.
Navigation uses the existing ImageCarousel
with `framed`; Microsoft alignment references use small ReferenceGallery
thumbnails with full-size modal views, not laptop frames. Process media stays
unframed. Full annotated home/navigation/library originals replace the draft's
repeated detail crops. The draft's workflow-editor audit screenshot, absent
from the local originals, is retained unchanged from Medium under
`Audit/Painpoints/Workflows.png`. The competitor section uses its raw audit, summary,
and comparison matrix. No unrelated reference images are imported.

Non-italic bracketed directions are applied rather than printed. Pain-point
and opportunity annotations become labeled InsightPills.
For pain pills, omit the "Pain point:" prefix: the shared component supplies
an accessible red Fluent Pin. Put each pain point in its own pill, including
separate "Confusing IA" and "High clicks" pills in the same named slot.
For opportunity pills, omit the "Opportunity to [type]:" or "Opportunity:" prefix
and set `opportunity="differentiate"`, `"enhance"`, or `"emphasize"` explicitly.
The component supplies the corresponding green Fluent Sparkle, Arrow Trending,
or Megaphone with an accessible category label. Use a separate pill per opportunity.
Differentiator and enhancement entries use rounded InsightCards with their existing pill
in the named `pill` slot; entries without an annotation do not gain one.
Each product card list puts all differentiators before enhancements, with
Microsoft alignment last. Preserve the relative order within each category.
The Library's redundant "Video of adding prompts from the input" pending-media
callout is intentionally omitted; the Chat differentiator retains its approved
add-prompt video.
Each card automatically starts with a bold singular "Differentiator" or
"Enhancement" title, followed by its content and any pill. Do not add separate
"Differentiators" or "Enhancements" group headings.
Differentiators have a decorative left sparkle; enhancements use the
`enhancement` variant with an upward-arrow icon. The supplied
pain-point opportunities are grouped in one `opportunity` InsightCard per pain
point, with the internal title "Opportunities to improve".
All InsightCard callouts have no fill, with ocean-blue text and borders;
their red/green pills keep their semantic colors.
All eight Microsoft alignment blocks use `variant="alignment"`, with an automatic
"Alignment with Microsoft" title and four-pane icon. Their existing reference
galleries belong inside the named `media` slot with `compact`, below the prose
and aligned to its left edge on desktop and mobile. Expanded multi-image
examples reuse ImageCarousel chevrons to browse originals, starting at the
selected thumbnail. Templates remains a text-only card.
Eyebrow/title pairs are
called callout headers, while content in cards is called callouts.
All five opportunities remain in three lists (two, two, and one). The supplied
three-click statistic receives a CaseStudyStat treatment, not a new metric.
The remaining prototype note stays a recognizable, visibly labeled
placeholder. Other video directions retain pending-media callouts until their
corresponding files are supplied and approved. Do not render a fake prototype
or embedded external site.
The draft's repeated feature numbers are normalized to 1-9; small grammar
edits do not add outcomes or achievements. Use the
[project-page-layout skill](../.github/skills/project-page-layout/SKILL.md)
when adding future case studies.

### Shared gallery API

Inline carousel chevrons and slide captions/descriptions use the shared
dark-sand brown, with matching keyboard focus. This applies to framed and
unframed carousels, not standalone image captions. Fullscreen overlay
chevrons and focus retain white ink for contrast on the dark backdrop.

Import `ImageCarousel` from `src/components/media/ImageCarousel.astro`. Supply a page-unique `id`, a descriptive `label`, and an ordered array of `{ src, alt, caption? }` objects using imported originals. Empty arrays fail the build; a single image remains a valid gallery without redundant controls. Use concise, individual-image captions rather than references to "left" and "right" from an earlier paired layout.

The Dragon Admin Center case study replaces the sample narrative using the owner's Medium draft (`01dc46ed3bb8`), with embedded images approved in article order. Its four solution galleries contain 1, 4, 6, and 3 images respectively. The thumbnail and hero use the owner's original `src/assets/DACScreens/DACSplash.png`. The organization, removal, and EHR galleries use the matching laptop-framed originals from `src/assets/DACScreens/`, as approved by the owner. The EHR added-users screen is named `Roles page.png` in that source folder; the selected-users removal screen also shows its confirmation dialog. The environment-picker section uses the owner-approved original `src/assets/DAC Documentation/Environment picker.png`, replacing the draft screenshot without inventing extra slides. The eight process images still come from the draft. Original Medium image files are stored unchanged under `src/assets/dragon-admin-center/`; ordered captions and alternatives live in `src/content/dragon-admin-center-media.ts`. Existing, unrelated source folders remain unpublished. Copy is lightly edited for grammar and individual-slide captions; the empty "Post GA enhancements" draft heading is not published, and no outcomes or metrics are invented.

DAC uses CaseStudyContents in its own Section before Product overview, linking
to the existing `product-overview`, `the-design`, and `the-process` anchors.
It replaces the old two-link bullet navigation inside the overview and shares
DrC's moon rail, floating pill, hover/keyboard expansion, and pill-only fading.
The process chapter starts directly with its first detailed section, without
the former four-item summary list; all four detailed process sections remain.

The existing `/projects/sample-case-study/` route is intentionally retained to avoid breaking links. The entry is no longer marked as a placeholder. Role, tools, and skill tags come from the author's supplied content.

Listening Parties is published at `/projects/listening-parties/` and included in Selected work. Its thumbnail and project hero both use the owner-approved `src/assets/ListeningParty/ListeningPartySplash2.png` original. Below the hero, "Concept walkthrough" uses the owner-approved `src/assets/ListeningParty/ListeningPartyVideo.mp4` unchanged with VideoPlayer. Its poster, `src/assets/ListeningParty/ListeningPartyVideo-poster.jpg`, is the video's first frame extracted at its native 1280 x 688 resolution, not the project splash image. Regenerate this poster when replacing the video. Playback uses native controls, metadata-only preload, and no autoplay. This approximately 96 MiB local video is an intentional exception to the external-hosting preference and remains below GitHub's 100 MiB per-file limit. Captions and a transcript have not been supplied. Additional narrative and project metadata remain pending author input.

eat! is published at `/projects/eat/` and included in Selected work. Its thumbnail and project hero both use the owner-approved `src/assets/eat!/eatSplash.png` original. Below the shared hero-first introduction, 17 slides from the owner-approved `src/assets/eat!/eat! Presentation.pptx` appear in the existing ImageCarousel. Original slides 12 (Product Demo) and 19 (Thanks!) are intentionally omitted; the remaining slides retain their source order with consecutive display numbering. The original template and artwork credits appear below the carousel instead of on the closing slide. PowerPoint exported each slide locally as a lossless 2560 x 1440 PNG under `src/assets/eat!/presentation/`, preserving the aspect ratio and artwork. These are deliberately static exports, not a live PowerPoint embed: animations and links within slides are not interactive. No deck is sent to an external viewer, and the PowerPoint source is not published. `src/content/eat-presentation.ts` owns the ordered imports, descriptive alternatives, and visible slide-number/title captions. To update the presentation, re-export the source at the same dimensions and update the content list to match, retaining the two intentional omissions. The existing carousel supplies keyboard, touch, button navigation, and a no-JavaScript scroll fallback without a new dependency. Other assets in the eat! folder remain unpublished.

Before exporting, make the deck's original Advent Pro and Roboto typefaces
available to PowerPoint, including their regular and bold faces and Roboto's
italic faces. Arial and Trebuchet MS must also be available. Font substitution
changes wrapping and causes overlaps even when the reported point sizes match.
The corrected exports use the original fonts and unchanged source point sizes
(including 30pt titles, 22pt feature labels, and 9pt process markers), rather
than shrinking text or changing the source deck. Check every slide after
exporting, especially the journey labels on slide 2, the two-line research
headings on slide 3, and the single-line insight labels below the illustrations
on slide 4. These fonts are export-time prerequisites only: the site still
loads no web fonts, and its own typography is unchanged.

The eat! page places a "Concept video" section above Presentation, using the
owner-approved `src/assets/eat!/Eat_FinalVideo_Compressed.mp4`. Its original
H.264 video stream is preserved without re-encoding; the audio is converted
from AAC to MP3 for playback in browsers without an AAC decoder, including
the integrated preview. When replacing this file, verify that audio actually
decodes during playback, not just that the video has an audio track.
It uses VideoPlayer with native controls, inline playback, metadata-only preload,
and no autoplay. The already approved slide 18 supplies its 16:9 poster.
This approximately 90 MiB local video is an intentional prototype exception to
the preference for externally hosted large videos; it is below GitHub's 100 MiB
per-file limit, but should not be duplicated or replaced with the larger original.
The uncompressed `src/assets/eat!/Eat_FinalVideo.mp4` is retained locally but
excluded from Git because it exceeds GitHub's 100 MiB per-file limit. Keep it
outside committed history; the site imports only the compressed version.
The video contains speech, but no captions were supplied and the owner declined
a transcript. Captions and a transcript remain unavailable. At the owner's
request, the video has no visible caption, concept description, or
caption-availability notice. Its accessible label remains on the video element.
The author's supplied metadata appears below the description, beside the hero: Product Designer and
UX Researcher roles, Figma as the tool, and UX Design, UX Research, and
Marketing skills.

ReXplore is unpublished (`published: false`), excluding it from Selected work,
generated project routes, and the sitemap. Its MDX, slide module, and approved
source assets are retained rather than deleted. Its archived thumbnail and hero
both use the owner-approved original
`src/assets/ReXplore/ReXplore.png`, without cropping or re-encoding. Its
hero-first introduction displays the supplied Product Designer and UX
Researcher roles, Figma tool, and UX Design and UX Research skills. The short
description summarizes the approved overview image, and its supplied year is 2023. The "Research process" section uses ImageCarousel to show slides 1-26
from the owner-approved `src/assets/ReXplore/Rexplore Process.pptx` in source
order. At the owner's request, slides 27 (template contact details) and 28
(no readable text) are omitted; the original Slidesgo, Flaticon, and Freepik
attribution appears below the carousel instead. Ordered imports, descriptive
alternatives, and numbered captions live in `src/content/rexplore-process.ts`.
PowerPoint exports are lossless 2560 x 1440 PNGs under
`src/assets/ReXplore/presentation/`, preserving the source's 16:9 aspect ratio,
artwork, font sizes, and wording. Export with the original Work Sans, Inter,
and Poppins regular and bold typefaces available; these are export-time
requirements, not web fonts. Inspect every exported slide when updating the
deck. The slides are static: embedded report and survey links are not
interactive. The PowerPoint source and other ReXplore assets remain unpublished.
