import { getText, uiText } from '../i18n'
import type { Language, Tree } from '../types/tree'

interface TreePickerProps {
  trees: Tree[]
  treeId: string
  language: Language
  onSelect: (treeId: string) => void
}

/** A native select laid invisibly over quiet text, so phones use their own picker. */
export function TreePicker({
  trees,
  treeId,
  language,
  onSelect,
}: TreePickerProps) {
  const labels = uiText[language]
  const sortedTrees = trees
    .map((tree) => ({ id: tree.id, name: getText(tree.commonName, language) }))
    .sort((a, b) => a.name.localeCompare(b.name, language === 'cz' ? 'cs' : 'en'))

  return (
    <div className="tree-picker">
      <span aria-hidden="true">
        {labels.allTrees} ({trees.length})
      </span>
      <select
        aria-label={labels.chooseTree}
        value={treeId}
        onChange={(event) => onSelect(event.target.value)}
      >
        {sortedTrees.map((tree) => (
          <option key={tree.id} value={tree.id}>
            {tree.name}
          </option>
        ))}
      </select>
    </div>
  )
}
