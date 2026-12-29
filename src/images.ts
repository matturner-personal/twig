import type { Tree } from './types/tree'

/** Every plate is exported at 1122 × 1402 plus a 720 px wide version for phones. */
export const plateWidth = 1122
export const plateHeight = 1402
export const plateSizes = '(min-width: 980px) 700px, 100vw'

export const getPlateSrcSet = (image: string) =>
  `${image.replace(/\.webp$/, '-720.webp')} 720w, ${image} ${plateWidth}w`

export const getThumbnail = (image: string) =>
  image.replace(/\.webp$/, '-thumb.webp')

/** Fetches a plate ahead of time so moving to that tree feels instant. */
export const preloadPlate = (tree: Tree) => {
  if (!tree.imageReady) {
    return
  }

  const image = new Image()
  image.sizes = plateSizes
  image.srcset = getPlateSrcSet(tree.image)
  image.src = tree.image
}
