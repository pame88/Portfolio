# Portfolio constitution

**Status:** Ratified  
**Ratified:** 2026-12-09  
**Companion:** [Site specification](SITE_SPECIFICATION.md)

## Purpose and scope

This constitution records the enduring principles for designing, building,
and maintaining this portfolio. The site presents approved UX/product design
and creative work through a calm, media-led editorial experience.

This constitution establishes the approved governing principles for the portfolio
and consolidates existing repository requirements. It does not approve
new content, authorize publication of source assets, or certify accessibility.
Existing contributor requirements remain in effect.

## I. Authenticity and publication consent

- Publish only author-approved projects, copy, claims, and media.
- Never invent accomplishments, metrics, roles, dates, collaborators, biography,
  contact details, or destinations to make a page appear complete.
- Clearly distinguish demonstration content, design concepts, and missing media.
  A concept is not a shipped outcome; a placeholder is not a working feature.
- Treat the presence of a file in the repository as storage, not publication
  consent. Preserve unused source material without exposing it through the site.
- Omit unknown optional metadata rather than supplying plausible values.

## II. A coherent, evolving design system

- Reuse shared components, semantic CSS tokens, color pairs, typography, gutters,
  and responsive patterns before adding local styling.
- Use Dragon Copilot Redesign as the shared project-page layout reference,
  without copying its narrative or forcing its chapter structure onto every page.
- Treat unintended visual inconsistency as a defect.
- Preserve intentional exceptions, including the homepage tide, About gradient,
  and Other map. Document new exceptions in their owning guide.
- Keep approved template changes synchronized across shared implementation,
  affected pages, relevant guides, and the page-layout skill.

## III. Compositional, static architecture

- Keep the site statically generated with Astro, strict TypeScript, and typed MDX.
  Content belongs in the collection; presentation belongs in reusable components.
- Keep component APIs small and typed. Extend existing building blocks rather
  than introducing parallel page templates, players, galleries, or frame artwork.
- Prefer native HTML and CSS. Add client-side JavaScript only for demonstrated
  interactions, with lifecycle cleanup and progressive enhancement.
- Do not add a backend, React runtime, dependency, or external service without
  a demonstrated need and a documented architectural tradeoff.

## IV. Accessible, resilient experiences

- Preserve semantic landmarks, heading hierarchy, meaningful alternatives,
  keyboard operation, visible focus, and readable contrast.
- Content and navigation must remain available without animation; essential
  reading must not depend on JavaScript.
- Respect reduced-motion preferences and changes to those preferences.
  Nonessential motion must be pausable using the documented interaction.
- Restore focus and normal page behavior when overlays close. Never leave a
  visitor trapped in a dialog or a scroll-locked page.
- Preserve responsive behavior, content order, and usable controls across
  narrow and wide screens. Do not rely on color alone to convey meaning.

## V. Faithful media presentation

- Preserve approved originals, source dimensions, proportions, and readable
  content. Do not silently crop, stretch, downsample, or re-encode media.
- Reuse ComputerFrame and its shared DesktopFooter for framed screens. Do not
  duplicate artwork or represent the static footer as live desktop information.
- Apply the correct playback mode: standalone content videos retain controls;
  framed videos are muted, inline, continuously looping, and control-free,
  with reduced-motion and Escape-to-pause behavior.
- Keep the original-quality bandwidth tradeoff explicit. Measure actual media
  behavior rather than claiming unverified performance or universal autoplay.

## VI. Portable and dependable delivery

- Support root hosting and a repository subpath through shared URL helpers.
  Do not hard-code a development origin or assume a production domain.
- Keep publication filtering, metadata, canonical URLs, media URLs, sitemap,
  and robots output consistent with the configured deployment.
- Surface invalid configuration, content, and playback failures explicitly
  through established validation or logging. Avoid success-shaped fallbacks.
- Protect unrelated work. Make surgical changes and preserve existing behavior
  outside the requested scope.

## VII. Evidence and documentation

- Read the README and relevant guides before changing implementation.
- Validate the requested outcome, not just an implementation detail. Inspect
  rendered spacing, image fit, playback, focus, and routing when those change.
- Run existing validation and the relevant production build for implementation
  changes; check affected routes at both root and repository-subpath hosting.
- Update the owning documentation when a decision changes. Do not leave an
  obsolete instruction beside a new rule or copy the same detailed API everywhere.
- Report checks actually performed, remaining limitations, and pending approvals.
  Automated checks are not a substitute for complete accessibility testing.

## Governance and amendments

The portfolio owner approves changes to content, visual direction, scope, and
intentional exceptions. Propose amendments by recording the affected principle,
reason, tradeoff, and consequences for existing pages. Once approved, update
this document, the specification, and any affected implementation, guides, or
skills together.

Use the documents by responsibility:

| Document                                                            | Responsibility                                                |
| ------------------------------------------------------------------- | ------------------------------------------------------------- |
| [Constitution](constitution.md)                                     | Enduring principles and amendment process                     |
| [Site specification](SITE_SPECIFICATION.md)                         | Product scope, page behavior, and acceptance criteria         |
| [Architecture](ARCHITECTURE.md)                                     | Technical structure and architectural tradeoffs               |
| [Design system](DESIGN_SYSTEM.md)                                   | Tokens, visual treatments, spacing, and documented exceptions |
| [Components](COMPONENTS.md)                                         | Component APIs and interaction contracts                      |
| [Content guide](CONTENT_GUIDE.md)                                   | Authoring, approved media, and publication workflow           |
| [Contributor requirements](../AGENTS.md)                            | Mandatory development workflow                                |
| [Page-layout skill](../.github/skills/project-page-layout/SKILL.md) | Reusable implementation guidance for shared layouts           |
| [Computer-frame skill](../.github/skills/computer-frame/SKILL.md)   | Framed image/video authoring and verification                 |

The initial [project plan](PROJECT_PLAN.md) describes the foundation stage, not
an instruction to restore removed routes or defer features already implemented.
If documents and implementation disagree, identify the discrepancy and resolve
the intended behavior before making a material change. Ratification does not
certify that all existing implementation meets these requirements.
