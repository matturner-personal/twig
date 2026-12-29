import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { BottomBar } from './components/BottomBar'
import { LanguageToggle } from './components/LanguageToggle'
import { MadeByMatFooter } from './components/MadeByMatFooter'
import { PlateKey } from './components/PlateKey'
import { ShuffleButton } from './components/ShuffleButton'
import { TreeInfo } from './components/TreeInfo'
import { TreeList } from './components/TreeList'
import { TreePicker } from './components/TreePicker'
import { TwigStage } from './components/TwigStage'
import { trees } from './data/trees'
import {
  getText,
  isLanguage,
  languageStorageKey,
  uiText,
} from './i18n'
import { preloadPlate } from './images'
import type { Language } from './types/tree'

const getInitialLanguage = (): Language => {
  try {
    const storedLanguage = window.localStorage.getItem(languageStorageKey)

    if (isLanguage(storedLanguage)) {
      return storedLanguage
    }
  } catch {
    // Storage can be blocked; fall through to the device language.
  }

  return navigator.language.toLowerCase().startsWith('cs') ? 'cz' : 'en'
}

/** The tree lives in the URL, so refresh, Back and shared links all work. */
const getTreeIdFromUrl = () => {
  const id = window.location.hash.slice(1)

  return trees.some((tree) => tree.id === id) ? id : (trees[0]?.id ?? '')
}

/** `#trees` is the page of all trees; anything else shows a single tree. */
const listHash = 'trees'
const isListUrl = () => window.location.hash.slice(1) === listHash

const shuffle = (ids: string[]) => {
  const result = [...ids]

  for (let index = result.length - 1; index > 0; index -= 1) {
    const other = Math.floor(Math.random() * (index + 1))
    ;[result[index], result[other]] = [result[other], result[index]]
  }

  return result
}

const showNotes = () => {
  const reduceMotion = window.matchMedia(
    '(prefers-reduced-motion: reduce)',
  ).matches

  document
    .querySelector('.plate-key')
    ?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth' })
}

function App() {
  const [treeId, setTreeId] = useState(getTreeIdFromUrl)
  const [isListOpen, setIsListOpen] = useState(isListUrl)
  const [language, setLanguage] = useState<Language>(getInitialLanguage)
  // Trees still to come; every tree is shown once before any repeats.
  const [queue, setQueue] = useState(() =>
    shuffle(trees.map((tree) => tree.id).filter((id) => id !== treeId)),
  )
  const shownPage = useRef('')
  const listScroll = useRef(0)
  const scrollToNotes = useRef(false)

  const currentIndex = trees.findIndex((tree) => tree.id === treeId)
  const currentTree = trees[currentIndex] ?? null
  const nextTree = trees.find((tree) => tree.id === queue[0]) ?? null
  const labels = uiText[language]

  useEffect(() => {
    try {
      window.localStorage.setItem(languageStorageKey, language)
    } catch {
      // The choice still applies for this visit.
    }

    document.documentElement.lang = language === 'cz' ? 'cs' : 'en'
  }, [language])

  useEffect(() => {
    if (currentTree) {
      const title = isListOpen
        ? uiText[language].allTrees
        : getText(currentTree.commonName, language)

      document.title = `${title} · Twig`
    }
  }, [currentTree, isListOpen, language])

  useEffect(() => {
    const handleHashChange = () => {
      setIsListOpen(isListUrl())

      if (isListUrl()) {
        return
      }

      const id = getTreeIdFromUrl()

      setTreeId(id)
      setQueue((current) => {
        const remaining = current.filter((queuedId) => queuedId !== id)

        return remaining.length > 0
          ? remaining
          : shuffle(trees.map((tree) => tree.id).filter((other) => other !== id))
      })
    }

    window.addEventListener('hashchange', handleHashChange)

    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  // A tree opens at its name. The list opens where it was left.
  useLayoutEffect(() => {
    const page = isListOpen ? listHash : treeId

    if (shownPage.current && shownPage.current !== page) {
      window.scrollTo(0, isListOpen ? listScroll.current : 0)
    }

    shownPage.current = page

    if (scrollToNotes.current && !isListOpen) {
      scrollToNotes.current = false
      showNotes()
    }
  }, [isListOpen, treeId])

  useEffect(() => {
    if (!isListOpen) {
      return
    }

    const rememberScroll = () => {
      listScroll.current = window.scrollY
    }

    window.addEventListener('scroll', rememberScroll, { passive: true })

    return () => window.removeEventListener('scroll', rememberScroll)
  }, [isListOpen])

  if (!currentTree) {
    return (
      <main className="app app--fallback">
        <h1>Twig</h1>
        <p>{labels.noTree}</p>
      </main>
    )
  }

  const openTree = (id: string) => {
    window.location.hash = id
  }

  const openNotes = () => {
    if (isListOpen) {
      scrollToNotes.current = true
      openTree(treeId)
    } else {
      showNotes()
    }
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
          <TreePicker
            trees={trees}
            treeId={treeId}
            language={language}
            onSelect={openTree}
          />
        </div>
      </header>

      {isListOpen ? (
        <TreeList trees={trees} language={language} />
      ) : (
        <main className="twig-layout">
          <section className="tree-heading" aria-labelledby="tree-title">
            <h1 id="tree-title">{getText(currentTree.commonName, language)}</h1>
            <p className="latin-name">
              <i lang="la">{currentTree.latinName}</i>
            </p>
          </section>

          <section className="stage-column" aria-labelledby="tree-title">
            <TwigStage
              key={currentTree.id}
              tree={currentTree}
              language={language}
              onReady={() => nextTree && preloadPlate(nextTree)}
            />
          </section>

          <PlateKey tree={currentTree} language={language} />

          <TreeInfo tree={currentTree} language={language} />

          <div className="stage-actions">
            <ShuffleButton
              label={labels.anotherTree}
              onShuffle={() => nextTree && openTree(nextTree.id)}
              disabled={!nextTree}
            />
            <span>
              {labels.currentFieldNote} {currentIndex + 1} / {trees.length}
            </span>
          </div>
        </main>
      )}

      <MadeByMatFooter language={language} />

      <BottomBar
        language={language}
        isListOpen={isListOpen}
        onOpenList={() => openTree(listHash)}
        onShuffle={() => nextTree && openTree(nextTree.id)}
        onOpenNotes={openNotes}
      />
    </div>
  )
}

export default App
