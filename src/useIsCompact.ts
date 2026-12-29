import { useSyncExternalStore } from 'react'

/**
 * Phones either way up, and any window too narrow for the side-by-side page.
 * Keep in step with the media queries in index.css.
 */
const compactQuery = window.matchMedia(
  '(max-width: 899px), (orientation: landscape) and (max-height: 500px)',
)

const subscribe = (onChange: () => void) => {
  compactQuery.addEventListener('change', onChange)

  return () => compactQuery.removeEventListener('change', onChange)
}

export const useIsCompact = () =>
  useSyncExternalStore(subscribe, () => compactQuery.matches)
