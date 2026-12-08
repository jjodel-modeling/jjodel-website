# Site refresh for Jjodel 3.2 (2026-12-08)

Goal: make jjodel.io read as active and current, saying only what is true of the released 3.2.
Proposal and decisions: Claude Doc "jjodel.io: proposte per un sito vivo" (project Jjodel.io).

## Changes
- Truth fixes: hero no longer says "No code generation"; pillar "All-in-one" becomes "One environment" with concrete Jjodie claims; "Zero friction" says you register; closing block drops "No account required" and links the local install guide; "Ready to try?" becomes "Try Jjodel in your browser"; Gold sponsor tier drops the newsletter (there is none); OCL paper shown as a preprint.
- Activity: releases 3.0, 3.1 and 3.2 are activity items; every feed row shows month and year; internal links drop the external arrow.
- Release banner and announcement read `CURRENT_RELEASE` in `src/lib/release.ts`, link to What's new and hide themselves after `announceUntilIso` (six weeks). Footer shows the current version.
- Screenshots of the released 3.2 (Turnstile template project) in `public/screenshots/`; hero uses the diagram and text view; `og:image` added. Old hero screenshot and the drawn teaching illustration removed.
- What you can do: three new rows (Edit models as text, Run models, Generate code); JjTL row mentions several source models.
- Teaching: Côte d'Azur removed; McMaster and An-Najah added by name and country; years of use for L'Aquila and Mälardalen; "Ready for a lab session" section.
- Research: "Cite Jjodel" section with BibTeX of the SoSyM 2025 paper; home links to it.
- Atom feed at `/feed.xml` and `/sitemap.xml`, both without new dependencies.
