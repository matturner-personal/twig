import { useEffect, useState } from 'react'
import { LanguageToggle } from './components/LanguageToggle'
import { MadeByMatFooter } from './components/MadeByMatFooter'
import { ShuffleButton } from './components/ShuffleButton'
import { TreeInfo } from './components/TreeInfo'
import { TwigStage } from './components/TwigStage'
import { trees } from './data/trees'
import {
  getText,
  isLanguage,
  languageStorageKey,
  uiText,
} from './i18n'
import type { Language } from './types/tree'

const firstTree = trees[0] ?? null

const getInitialLanguage = (): Language => {
  const storedLanguage = window.localStorage.getItem(languageStorageKey)

  return isLanguage(storedLanguage) ? storedLanguage : 'en'
}

function App() {
  const [treeId, setTreeId] = useState(firstTree?.id ?? '')
  const [language, setLanguage] = useState<Language>(getInitialLanguage)

  useEffect(() => {
    window.localStorage.setItem(languageStorageKey, language)
    document.documentElement.lang = language === 'cz' ? 'cs' : 'en'
  }, [language])

  const currentTree = trees.find((tree) => tree.id === treeId) ?? null
  const labels = uiText[language]

  if (!currentTree) {
    return (
      <main className="app app--fallback">
        <h1>Twig</h1>
        <p>{labels.noTree}</p>
      </main>
    )
  }

  const currentIndex = trees.findIndex((tree) => tree.id === currentTree.id)

  const handleShuffle = () => {
    if (trees.length < 2) {
      return
    }

    const nextTrees = trees.filter((tree) => tree.id !== currentTree.id)
    const nextTree = nextTrees[Math.floor(Math.random() * nextTrees.length)]

    if (!nextTree) {
      return
    }

    setTreeId(nextTree.id)
  }

  return (
    <div className="app">
      <header className="site-header">
        <div className="brand-lockup">
          <p className="brand-name">Twig</p>
          <p className="tagline">{labels.tagline}</p>
        </div>
        <div className="header-tools">
          <LanguageToggle language={language} onChange={setLanguage} />
          <p className="record-count">
            {trees.length} {labels.fieldNotes}
          </p>
        </div>
      </header>

      <main className="twig-layout">
        <section className="tree-heading" aria-labelledby="tree-title">
          <h1 id="tree-title">{getText(currentTree.commonName, language)}</h1>
          <p className="latin-name">
            <i>{currentTree.latinName}</i>
          </p>
        </section>

        <section
          className="stage-column"
          aria-label={`${getText(currentTree.commonName, language)} twig illustration`}
        >
          <TwigStage tree={currentTree} language={language} />
        </section>

        <TreeInfo tree={currentTree} language={language} />

        <div className="stage-actions">
          <ShuffleButton
            label={labels.anotherTree}
            onShuffle={handleShuffle}
            disabled={trees.length < 2}
          />
          <span>
            {labels.currentFieldNote} {currentIndex + 1} / {trees.length}
          </span>
        </div>
      </main>

      <MadeByMatFooter language={language} />
    </div>
  )
}

export default App
