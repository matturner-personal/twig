import { uiText } from '../i18n'
import type { View } from '../route'
import type { Language } from '../types/tree'

interface TopNavProps {
  language: Language
  view: View
  onOpen: (view: View) => void
  onShuffle: () => void
}

/** Wide windows show the picture and notes together, so they share one link. */
export function TopNav({ language, view, onOpen, onShuffle }: TopNavProps) {
  const { tabs, treePage, allTrees, navigation } = uiText[language]
  const current = view === 'notes' ? 'picture' : view
  const links: { view: View; label: string }[] = [
    { view: 'picture', label: treePage },
    { view: 'trees', label: allTrees },
    { view: 'quiz', label: tabs.quiz },
  ]

  return (
    <nav className="top-nav" aria-label={navigation}>
      {links.map((link) => (
        <button
          key={link.view}
          type="button"
          aria-current={link.view === current ? 'page' : undefined}
          onClick={() => onOpen(link.view)}
        >
          {link.label}
        </button>
      ))}
      <button type="button" className="top-nav__shuffle" onClick={onShuffle}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M3 7h3.5c5 0 6 10 11 10H21M3 17h3.5c1.800 0 3-1.300 4-3M13.500 10c1-1.700 2.200-3 4-3H21M18 4l3 3-3 3M18 14l3 3-3 3" />
        </svg>
        {tabs.shuffle}
      </button>
    </nav>
  )
}
