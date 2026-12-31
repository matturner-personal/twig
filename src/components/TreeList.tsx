import { getText, uiText } from '../i18n'
import { getThumbnail } from '../images'
import type { Language, Tree } from '../types/tree'
import { VisitNote } from './VisitNote'

interface TreeListProps {
  trees: Tree[]
  language: Language
}

export function TreeList({ trees, language }: TreeListProps) {
  const locale = language === 'cz' ? 'cs' : 'en'
  const sortedTrees = [...trees].sort((a, b) =>
    getText(a.commonName, language).localeCompare(
      getText(b.commonName, language),
      locale,
    ),
  )

  return (
    <main className="tree-list">
      <h1>{uiText[language].allTrees}</h1>
      <ul>
        {sortedTrees.map((tree) => (
          <li key={tree.id}>
            <a href={`#${tree.id}`}>
              <img
                src={getThumbnail(tree.image)}
                width={288}
                height={360}
                alt=""
                loading="lazy"
                decoding="async"
              />
              {getText(tree.commonName, language)}
            </a>
          </li>
        ))}
      </ul>
      <VisitNote language={language} />
    </main>
  )
}
