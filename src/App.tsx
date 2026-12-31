import { useEffect, useLayoutEffect, useState } from 'react'
import { BottomBar } from './components/BottomBar'
import { LanguageToggle } from './components/LanguageToggle'
import { MadeByMatFooter } from './components/MadeByMatFooter'
import { PhonePicture } from './components/PhonePicture'
import { PlateKey } from './components/PlateKey'
import { Quiz } from './components/Quiz'
import { TreeInfo } from './components/TreeInfo'
import { TreeList } from './components/TreeList'
import { TopNav } from './components/TopNav'
import { TwigStage } from './components/TwigStage'
import { trees } from './data/trees'
import {
  getText,
  isLanguage,
  languageStorageKey,
  uiText,
} from './i18n'
import { preloadPlate } from './images'
import { openRoute, parseRoute, type View } from './route'
import { shuffle } from './shuffle'
import type { Language } from './types/tree'
import { useIsCompact } from './useIsCompact'
import { countPage } from './visits'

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

const createQueue = (currentId: string) =>
  shuffle(trees.map((tree) => tree.id).filter((id) => id !== currentId))

function App() {
  const [{ view, treeId }, setPage] = useState(() => {
    const route = parseRoute(window.location.hash)

    return { view: route.view, treeId: route.treeId ?? trees[0]?.id ?? '' }
  })
  const [language, setLanguage] = useState<Language>(getInitialLanguage)
  // Trees still to come; every tree is shown once before any repeats.
  const [queue, setQueue] = useState(() => createQueue(treeId))
  const isCompact = useIsCompact()
  const isListOpen = view === 'trees'

  const currentTree = trees.find((tree) => tree.id === treeId) ?? null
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
      const route = parseRoute(window.location.hash)
      const id = route.treeId

      setPage((current) => ({ view: route.view, treeId: id ?? current.treeId }))

      if (id) {
        setQueue((current) => {
          const remaining = current.filter((queuedId) => queuedId !== id)

          return remaining.length > 0 ? remaining : createQueue(id)
        })
      }
    }

    window.addEventListener('hashchange', handleHashChange)

    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  // Counted by page and tree, always under the English name.
  useEffect(() => {
    const tree = trees.find(({ id }) => id === treeId)
    const name = tree ? getText(tree.commonName, 'en') : 'Twig'

    if (view === 'trees' || view === 'quiz') {
      countPage(view, view === 'quiz' ? 'Twig: Quiz' : 'Twig: All trees')
    } else {
      countPage(
        view === 'notes' ? `${treeId}/notes` : treeId,
        view === 'notes' ? `Twig: ${name}, notes` : `Twig: ${name}`,
      )
    }
  }, [view, treeId])

  // Each page starts at its top, not wherever the last one was scrolled to.
  useLayoutEffect(() => {
    window.scrollTo(0, 0)
  }, [view, treeId])

  if (!currentTree) {
    return (
      <main className="app app--fallback">
        <h1>Twig</h1>
        <p>{labels.noTree}</p>
      </main>
    )
  }

  const openTree = (id: string) => openRoute('picture', id)
  const openView = (nextView: View) => openRoute(nextView, treeId)
  const openNextTree = () =>
    nextTree && openRoute(view === 'notes' ? 'notes' : 'picture', nextTree.id)
  const preloadNext = () => nextTree && preloadPlate(nextTree)

  if (isCompact) {
    const name = getText(currentTree.commonName, language)

    return (
      <div className="phone">
        <div className="phone-tools">
          <LanguageToggle language={language} onChange={setLanguage} />
        </div>
        {/* Kept mounted so the score survives a look at another tab. */}
        <div className="phone-page" hidden={view !== 'quiz'}>
          <Quiz language={language} onOpenTree={(id) => openRoute('notes', id)} />
        </div>
        {view === 'trees' ? (
          <TreeList trees={trees} language={language} />
        ) : null}
        {view === 'picture' || view === 'notes' ? (
          <main className="phone-main">
            <div className="phone-heading">
              <h1>{name}</h1>
              <p className="latin-name">
                <i lang="la">{currentTree.latinName}</i>
              </p>
            </div>
            {view === 'picture' ? (
              <PhonePicture
                key={currentTree.id}
                tree={currentTree}
                language={language}
                onReady={preloadNext}
              />
            ) : (
              <div className="phone-scroll" key={currentTree.id}>
                <TreeInfo tree={currentTree} language={language} />
              </div>
            )}
          </main>
        ) : null}
        <BottomBar
          language={language}
          view={view}
          onOpen={openView}
          onShuffle={openNextTree}
        />
      </div>
    )
  }

  return (
    <div className="app">
      <header className="site-header">
        <div className="brand-lockup">
          <p className="brand-name">Twig</p>
          <p className="tagline">{labels.tagline}</p>
        </div>
        <TopNav
          language={language}
          view={view}
          onOpen={openView}
          onShuffle={openNextTree}
        />
        <LanguageToggle language={language} onChange={setLanguage} />
      </header>

      {isListOpen ? <TreeList trees={trees} language={language} /> : null}

      <div className="quiz-page" hidden={view !== 'quiz'}>
        <Quiz language={language} onOpenTree={openTree} />
      </div>

      {view === 'picture' || view === 'notes' ? (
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
              onReady={preloadNext}
            />
          </section>

          <PlateKey tree={currentTree} language={language} />

          <TreeInfo tree={currentTree} language={language} />
        </main>
      ) : null}

      <MadeByMatFooter language={language} />
    </div>
  )
}

export default App
