import type { ReactNode } from 'react'
import { uiText } from '../i18n'
import type { View } from '../route'
import type { Language } from '../types/tree'

interface BottomBarProps {
  language: Language
  view: View
  onOpen: (view: View) => void
  onShuffle: () => void
}

const icons: Record<View | 'shuffle', ReactNode> = {
  picture: (
    <path d="M5 19C4 10 9 4.5 20 4c.5 11-5 16-13 14.5M5 19c3-5 6-8 10-10M5 19l-1.500 2" />
  ),
  notes: <path d="M6 3.5h12v17H6zM9 8h6M9 12h6M9 16h4" />,
  shuffle: (
    <path d="M3 7h3.5c5 0 6 10 11 10H21M3 17h3.5c1.800 0 3-1.300 4-3M13.500 10c1-1.700 2.200-3 4-3H21M18 4l3 3-3 3M18 14l3 3-3 3" />
  ),
  trees: (
    <>
      <rect x="4" y="4" width="6.5" height="6.5" rx="1.2" />
      <rect x="13.5" y="4" width="6.5" height="6.5" rx="1.2" />
      <rect x="4" y="13.5" width="6.5" height="6.5" rx="1.2" />
      <rect x="13.5" y="13.5" width="6.5" height="6.5" rx="1.2" />
    </>
  ),
  quiz: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M9.700 9.500a2.400 2.400 0 1 1 3.300 2.300c-.7.300-1 .8-1 1.700M12 16.400v.1" />
    </>
  ),
}

export function BottomBar({
  language,
  view,
  onOpen,
  onShuffle,
}: BottomBarProps) {
  const labels = uiText[language].tabs

  const renderTab = (tab: View) => (
    <button
      type="button"
      aria-current={tab === view ? 'page' : undefined}
      onClick={() => onOpen(tab)}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        {icons[tab]}
      </svg>
      {labels[tab]}
    </button>
  )

  return (
    <nav className="bottom-bar" aria-label={uiText[language].navigation}>
      {renderTab('picture')}
      {renderTab('notes')}
      <button type="button" className="bottom-bar__shuffle" onClick={onShuffle}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          {icons.shuffle}
        </svg>
        {labels.shuffle}
      </button>
      {renderTab('trees')}
      {renderTab('quiz')}
    </nav>
  )
}
