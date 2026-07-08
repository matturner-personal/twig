import { getText, uiText } from '../i18n'
import type { Language, Tree } from '../types/tree'

interface ComingSoonTwigProps {
  tree: Tree
  language: Language
}

export function ComingSoonTwig({ tree, language }: ComingSoonTwigProps) {
  return (
    <div
      className="coming-soon"
      role="img"
      aria-label={`${getText(tree.commonName, language)} twig illustration coming soon`}
    >
      <div className="pressed-sprig" aria-hidden="true">
        <span className="pressed-sprig__stem" />
        <span className="pressed-sprig__leaf pressed-sprig__leaf--one" />
        <span className="pressed-sprig__leaf pressed-sprig__leaf--two" />
        <span className="pressed-sprig__leaf pressed-sprig__leaf--three" />
        <span className="pressed-sprig__leaf pressed-sprig__leaf--four" />
      </div>
      <div className="coming-soon__copy">
        <p>{uiText[language].comingSoonTitle}</p>
        <span>{uiText[language].comingSoonText}</span>
      </div>
    </div>
  )
}
