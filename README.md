# Twig

A field guide to twenty trees, learned one twig at a time.

**[Open the app](https://twig-madebymat.vercel.app)** · [Read how it was made](https://matturner-personal.github.io/#twig)

<p>
  <img src="docs/screens/1.webp" alt="Hazel, labelled" width="240">
  <img src="docs/screens/2.webp" alt="Field notes" width="240">
  <img src="docs/screens/3.webp" alt="All twenty trees" width="240">
</p>

## What it does

- One picture fills the screen, with the leaf, bud and fruit labelled
- Short field notes, an index of all twenty trees, and a quiz
- English and Czech
- A link for each tree, such as `/#hazel`

## Run it

```bash
npm install
npm run dev
```

`npm run build` makes the version that goes online.

## Add or replace a picture

1. Export three WebP files into `public/twigs/`: `name.webp` (1122 × 1402), `name-720.webp` (720 × 900) and `name-thumb.webp` (288 × 360).
2. Use a white background. The page prints pictures onto its paper with a multiply blend.
3. Give a replacement a new file name, because browsers keep pictures for 30 days.
4. Set the labels in `src/data/trees.ts`. They are percentages of the picture: `x, y` is the ring, and `labelX, labelY` is the middle of the label.

## How it's built

React, TypeScript and Vite.

| Where | What |
|---|---|
| `src/data/trees.ts` | The trees, their notes and where each label sits |
| `public/twigs/` | The pictures |
| `docs/style-guide.md` | How Twig looks and why |

---

Part of [Made by Mat](https://matturner-personal.github.io), nine small apps made at home.
