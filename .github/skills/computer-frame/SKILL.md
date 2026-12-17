---
name: computer-frame
description: Place approved screenshots inside the portfolio's laptop frame with its shared desktop footer. Use when adding or updating framed screens, laptop mockups, or the faux desktop taskbar.
---

# Framed portfolio screens

## Read first

- Read `README.md`, `AGENTS.md`, and the relevant sections of
  `docs/COMPONENTS.md` and `docs/CONTENT_GUIDE.md`.
- Inspect the target page and reuse its existing Section or gallery composition.
- Publish only screenshots explicitly selected or approved by the author.

## Compose, do not duplicate

Use `src/components/media/ComputerFrame.astro` with an imported image or video and
descriptive alt text. It automatically includes the shared
`src/components/media/DesktopFooter.astro`. Do not copy the footer image or
screen-positioning styles into a page or another component.

Example from a project MDX entry under `src/content/projects/`:

```mdx
import Section from "../../components/layout/Section.astro";
import ComputerFrame from "../../components/media/ComputerFrame.astro";
import screen from "../../assets/DrC/DrCVision/DrCVisionHome.png";

<Section>
  <ComputerFrame
    src={screen}
    alt="Dragon Copilot home concept with a prompt, attention items, and schedule."
  />
</Section>
```

Replace the example import and alternative with the author's selected screen.
For multiple screens, compose multiple ComputerFrame instances within the
page's existing layout, or use the shared ImageCarousel with `framed` for
related slides. Do not frame an image that already contains a laptop
or taskbar without checking the intended treatment.

## Shared behavior and ownership

- Use the shared static `src/assets/computer-frame.svg` artwork through
  ComputerFrame. It closely recreates the original rounded black lid, camera,
  glass highlight, and silver base without embedded raster content or motion.
  Keep `src/assets/ComputerFrame.png` as source reference only. The SVG preserves
  its 19755 x 11791 canvas and transparent opening at x: 2400, y: 674,
  width: 14975, height: 9340; retain the shared screen/footer coordinates.
  Its metallic/black gradients are local artwork-only color exceptions.
  Render it as a decorative image so repeated frames cannot duplicate inline IDs.
- ComputerFrame owns the laptop artwork, measured screen opening, accessible
  media, and responsive layout. Images use `src: ImageMetadata` and required
  `alt: string`. Videos use `type="video"`, a `?url` import as `src`, their native
  numeric `width` and `height`, and descriptive `alt` as the accessible label.
  For example, the redesign Chat video uses the approved
  `src/assets/DrC/DrCVision/Chat/Chat.mp4` replacement at 2494 x 1474.
- All videos inside computer frames play muted and inline, loop indefinitely,
  and show no native controls, custom playback buttons, or captions. Reuse
  VideoPlayer's framed mode through ComputerFrame; do not build a parallel player.
  Honor reduced motion and allow Escape to pause, announcing the shortcut in the
  accessible description. Without JavaScript, the video remains still.
  Standalone videos retain their existing controls.
- For enhancement/differentiator card clips, use VideoPreview in InsightCard's
  named `media` slot, with an approved `?url`, descriptive `label`, and a lossless,
  native-size `poster` extracted from that clip. It composes ComputerFrame for
  both the still thumbnail and expanded video; do not duplicate frame geometry.
  The thumbnail never autoplays. Its large translucent dark-sand brown circle
  (75% opacity) and solid white play triangle with visibly rounded corners open
  the shared MediaOverlay. Center the triangle's visible bounds with equal
  left-edge/right-tip gaps to the circle. The overlay has a transparent panel,
  dark-sand backdrop, white X, focus return, and no scrolling or scrollbars.
  Explicit activation immediately starts the muted, inline, control-free loop,
  including under reduced motion; changing to reduced motion pauses it.
  Dismissal/removal stops and resets playback; reopening starts at the beginning.
  VideoPreview uses ComputerFrame's `autoplay={false}` mode and optional `poster`
  so closed modal videos never start or preload. Keep default inline autoplay,
  reduced-motion handling, and standalone controls unchanged.
  Preserve the original-file link fallback and visible/logged playback errors.
- For screenshot stills inside cards, use ReferenceGallery with `framed` in the
  named `media` slot, usually with `showTitle={false}`. It composes ComputerFrame
  for the thumbnail and opens the unchanged original screenshot in the shared
  accessible overlay. Do not leave card screenshots as nonexpandable frames.
- DesktopFooter renders the approved `src/assets/desktop-footer.png` original
  (2490 x 73). Replace this shared image once to update every framed screen;
  do not recreate its weather, search, app icons, or tray icons in SVG/CSS.
  The component has no per-instance options.
- Preserve original imported files and source dimensions. Do not rasterize
  the composition, re-encode media, stretch screenshots, or crop their content.
- Screenshots use their natural width-relative height and shrink only when
  necessary to retain the footer. The shared footer absorbs unused screen
  height, preventing a gap above wide screenshots. Keep its original artwork
  at its native ratio and extend only the backing below it, using the sampled
  bottom-edge `--art-footer-surface`. Tall screenshots may leave dark side
  space rather than hiding the footer or distorting the image.
  Preserve the 1px dark seam beneath the frame's antialiased opening edges.
- Keep footer artwork decorative, noninteractive, and hidden from assistive
  technology. Its weather, apps, clock, and date are static screenshot content,
  not live data or the viewer's desktop.
- Keep frame artwork static and images lazy-loaded; inline framed videos reserve their
  original dimensions and use metadata preload. Do not add React, dependencies,
  duplicate playback scripts, network weather requests, duplicate SVG IDs, or external fonts.
- Keep artwork-only color exceptions local to their owning components.
  Remeasure screen coordinates only if the frame asset changes.

## Verify

- Update the owning component/content guides when behavior or approved assets
  change.
- Run `npm run validate`.
- Verify affected routes at both `/` and a repository subpath, at desktop and
  mobile widths. Check image loading, preserved proportions, visible footer,
  no overflow, and screen-edge alignment.
- When changing frame layout, also check multiple instances with wide and tall
  screenshots: footer artwork proportions must match and remain visible,
  while the backing height adapts to remove unused space above the screenshot.
