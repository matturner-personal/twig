import { getText, uiText } from '../i18n'
import type { Language, Tree } from '../types/tree'

interface TreeInfoProps {
  tree: Tree
  language: Language
}

export function TreeInfo({ tree, language }: TreeInfoProps) {
  const labels = uiText[language]

  return (
    <aside
      className="tree-info"
      aria-label={`${getText(tree.commonName, language)}: ${labels.fieldNote}`}
    >
      <section className="printed-note field-note">
        <p className="section-label">{labels.fieldNote}</p>
        <p>{getText(tree.shortDescription, language)}</p>
      </section>

      <section className="printed-note tips-section">
        <p className="section-label">{labels.recognitionTips}</p>
        <ul>
          {tree.recognitionTips.map((tip) => (
            <li key={tip.en}>{getText(tip, language)}</li>
          ))}
        </ul>
      </section>

      <dl className="details-list">
        <div>
          <dt>{labels.family}</dt>
          <dd>{getText(tree.family, language)}</dd>
        </div>
        <div>
          <dt>{labels.habitat}</dt>
          <dd>{getText(tree.habitat, language)}</dd>
        </div>
        <div>
          <dt>{labels.seasonalClue}</dt>
          <dd>{getText(tree.seasonalClue, language)}</dd>
        </div>
      </dl>
    </aside>
  )
}
