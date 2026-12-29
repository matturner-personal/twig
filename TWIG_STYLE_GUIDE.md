# Twig Style Guide

Twig is a minimalist botanical field guide: one tree at a time, presented like
a printed recognition plate with quiet scientific annotations.

## Product Feel

- Calm, precise, handmade, educational, and elegant.
- More natural history notebook than SaaS interface.
- More printed page than dashboard.
- Personal and lightweight enough to sit comfortably in the Made by Mat world.

## Typography

- Use a bookish serif for tree names, botanical headings, and quiet editorial
  moments. Preferred stack: Newsreader, Libre Baskerville, Georgia, serif.
- Use a restrained sans serif for controls, labels, and practical UI text.
  Preferred stack: IBM Plex Sans, Inter, system sans.
- Tree names should feel like plate titles: large, elegant, and readable.
- Latin names are italic, understated, and close to the tree name.
- Small labels use uppercase with modest letter spacing. Keep them restrained,
  never loud.

## Colour Palette

- `--paper`: warm off-white parchment, close to `#faf6ed`.
- `--ink`: near-black ink, not pure black.
- `--muted-ink`: softened grey-brown for secondary notes.
- `--botanical-green`: muted natural green for active details.
- `--bark-brown`: warm brown for section labels and botanical warmth.
- `--rule`: fine printed divider lines.
- `--paper-deep`: slightly deeper parchment for washes or subtle depth.

Avoid bright greens, saturated colour blocks, harsh black text, and generic app
gradients.

## Layout Principles

- The illustration is the hero. Interface elements must feel secondary.
- Prefer whitespace, type, indentation, and fine rules over boxes.
- Avoid dashboard grids and card stacks.
- On mobile, each tab (Picture, Notes, Trees, Quiz) fills one screen without
  scrolling, with Shuffle in the middle of a fixed bottom bar.
- On desktop, use an editorial field-guide layout with the image large and
  slightly left-biased, and notes as a quiet companion.

## Illustration Rules

- Botanical images should appear printed on the paper, not trapped inside a
  bordered frame.
- Do not add thick borders, heavy shadows, or card backgrounds around the
  illustration.
- Let branches bleed or crop gently toward the left or lower-left edge when it
  makes the plate feel more natural.
- Preserve generous negative space around the subject.
- Future tree images should be high-resolution botanical plates or scientific
  branch studies with transparent or paper-compatible backgrounds.

## Annotation Rules

- Annotations are scientific labels, not app controls.
- Show key twig features directly on the plate with small ink-like rings and
  fine leader lines.
- Annotation labels are always visible, small, quiet, and readable.
- Keep annotation text short enough to feel printed on the illustration rather
  than layered over it.
- Provide useful `aria-label` text for each annotation group.
- On mobile, show only the feature name on the plate and put the longer notes in
  the key directly beneath it.

## Coming Soon Plates

- Coming-soon trees should still feel intentional.
- Use faint line-art botanical placeholders and printed-note copy.
- Keep the copy elegant:
  - "Twig coming soon"
  - "The field note is ready. The branch illustration is still being pressed."
- Never show broken image icons or empty app panels.

## What To Avoid

- Boxed dashboard cards for every section.
- Thick borders, drop shadows, glassmorphism, or glossy UI effects.
- Pill labels over the illustration.
- Bright accent colours.
- Over-animation.
- Marketing-style hero layouts.
- Dense controls that compete with the botanical plate.

## Future Tree Images

- Add images under `public/twigs/`.
- Reference them with absolute public paths such as `/twigs/example-tree.webp`.
- Use percentage-based annotation coordinates so labels remain responsive.
- Check every new plate on mobile before shipping; annotation collisions are
  easier to notice there.
