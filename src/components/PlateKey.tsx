import { getText, uiText } from '../i18n'
import type { Language, Tree } from '../types/tree'

interface PlateKeyProps {
  tree: Tree
  language: Language
}

/** The plate's notes as text: a printed key on phones, screen-reader only above. */
export function PlateKey({ tree, language }: PlateKeyProps) {
  if (tree.parts.length === 0) {
    return null
  }

  return (
    <section className="plate-key" aria-labelledby="plate-key-title">
      <p className="section-label" id="plate-key-title">
        {uiText[language].onThePlate}
      </p>
      <dl>
        {tree.parts.map((part) => (
          <div key={part.id}>
            <dt>{getText(part.label, language)}</dt>
            <dd>{getText(part.shortDescription, language)}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
