import { uiText } from '../i18n'
import type { Language } from '../types/tree'

interface BottomBarProps {
  language: Language
  isListOpen: boolean
  onOpenList: () => void
  onShuffle: () => void
  onOpenNotes: () => void
}

/** Phone navigation. Wider screens use the picker and the "Another tree" link instead. */
export function BottomBar({
  language,
  isListOpen,
  onOpenList,
  onShuffle,
  onOpenNotes,
}: BottomBarProps) {
  const labels = uiText[language]

  return (
    <nav className="bottom-bar" aria-label={labels.navigation}>
      <button
        type="button"
        aria-current={isListOpen ? 'page' : undefined}
        onClick={onOpenList}
      >
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <rect x="4" y="4" width="6.5" height="6.5" rx="1.2" />
          <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2" />
          <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2" />
          <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2" />
        </svg>
        <span>{labels.allTrees}</span>
      </button>
      <button type="button" className="bottom-bar__shuffle" onClick={onShuffle}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 7h3.5c5 0 6 10 11 10H21M3 17h3.500c1.800 0 3-1.300 4-3M13.500 10c1-1.700 2.200-3 4-3H21M18 4l3 3-3 3M18 14l3 3-3 3" />
        </svg>
        <span>{labels.shuffle}</span>
      </button>
      <button type="button" onClick={onOpenNotes}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M6 3.500h12v17H6zM9 8h6M9 12h6M9 16h4" />
        </svg>
        <span>{labels.notes}</span>
      </button>
    </nav>
  )
}
