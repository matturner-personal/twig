# Twig

Twig is a minimalist botanical field guide app for learning trees one twig at a
time.

All 20 trees have a finished plate, in English and Czech. Each tree has its own
link (for example `/#hazel`).

## Adding or replacing a plate

Export three WebP files into `public/twigs/`: `name.webp` (1122 × 1402),
`name-720.webp` (720 × 900) and `name-thumb.webp` (288 × 360). Use a white background, because the page prints
plates onto its paper with a multiply blend. Give a replacement a new file name,
since plates are cached by browsers for 30 days.

Label positions in `src/data/trees.ts` are percentages of the plate:
`x, y` is the ring on the feature, `labelX, labelY` the centre of the label.

## Run locally

```sh
npm install
npm run dev
```

## Build

```sh
npm run build
```
