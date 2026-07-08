import { uiText } from '../i18n'
import type { Language } from '../types/tree'

interface MadeByMatFooterProps {
  language: Language
}

export function MadeByMatFooter({ language }: MadeByMatFooterProps) {
  return (
    <footer className="site-footer">
      <span>Twig</span>
      <span>{uiText[language].tagline}</span>
      <span>Made by Mat</span>
    </footer>
  )
}
