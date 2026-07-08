import type { Language } from '../types/tree'
import { uiText } from '../i18n'

interface LanguageToggleProps {
  language: Language
  onChange: (language: Language) => void
}

export function LanguageToggle({ language, onChange }: LanguageToggleProps) {
  return (
    <div
      className="language-toggle"
      role="group"
      aria-label={uiText[language].languageToggle}
    >
      <button
        type="button"
        aria-pressed={language === 'en'}
        onClick={() => onChange('en')}
      >
        EN
      </button>
      <span aria-hidden="true">/</span>
      <button
        type="button"
        aria-pressed={language === 'cz'}
        onClick={() => onChange('cz')}
      >
        CZ
      </button>
    </div>
  )
}
