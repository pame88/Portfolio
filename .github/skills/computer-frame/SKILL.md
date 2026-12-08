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

Use `src/components/media/ComputerFrame.astro` with an imported image and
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

- ComputerFrame owns the laptop artwork, measured screen opening, accessible
  screenshot, and responsive layout. Its small API is `src: ImageMetadata`
  and required `alt: string`.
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
- Keep the composition static and lazy-loaded. Do not add React, dependencies,
  scripts, network weather requests, duplicate SVG IDs, or external fonts.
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
