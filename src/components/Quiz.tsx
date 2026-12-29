import { useEffect, useState } from 'react'
import { trees } from '../data/trees'
import { getText, uiText } from '../i18n'
import {
  getPlateSrcSet,
  plateHeight,
  plateSizes,
  plateWidth,
  preloadPlate,
} from '../images'
import { shuffle } from '../shuffle'
import type { Language, Tree } from '../types/tree'

interface QuizProps {
  language: Language
  onOpenTree: (treeId: string) => void
}

interface Round {
  answer: Tree
  options: Tree[]
  /** Trees still to ask, so nothing repeats until all have come up. */
  remaining: Tree[]
}

const createRound = (queue: Tree[], previous?: Tree): Round => {
  const [answer, ...remaining] =
    queue.length > 0 ? queue : shuffle(trees.filter((tree) => tree !== previous))
  const others = shuffle(trees.filter((tree) => tree !== answer)).slice(0, 3)

  return { answer, options: shuffle([answer, ...others]), remaining }
}

export function Quiz({ language, onOpenTree }: QuizProps) {
  const labels = uiText[language].quiz
  const [round, setRound] = useState(() => createRound(shuffle(trees)))
  const [chosenId, setChosenId] = useState<string>()
  const [score, setScore] = useState({ right: 0, asked: 0 })
  const { answer, options, remaining } = round
  const isRight = chosenId === answer.id

  useEffect(() => {
    if (remaining[0]) {
      preloadPlate(remaining[0])
    }
  }, [remaining])

  const choose = (id: string) => {
    setChosenId(id)
    setScore(({ right, asked }) => ({
      right: right + (id === answer.id ? 1 : 0),
      asked: asked + 1,
    }))
  }

  return (
    <main className="phone-main quiz">
      <div className="quiz__heading" aria-live="polite">
        <h1>
          {chosenId ? getText(answer.commonName, language) : labels.question}
        </h1>
        <p>
          {chosenId ? `${isRight ? labels.right : labels.wrong} ` : null}
          {score.asked > 0 ? labels.score(score.right, score.asked) : labels.hint}
        </p>
      </div>
      <div className="phone-plate-area">
        <div className="phone-plate is-ready">
          <img
            key={answer.id}
            src={answer.image}
            srcSet={getPlateSrcSet(answer.image)}
            sizes={plateSizes}
            width={plateWidth}
            height={plateHeight}
            alt={labels.imageAlt}
            className="twig-stage__image"
          />
        </div>
      </div>
      <div className="quiz__options">
        {options.map((tree) => (
          <button
            key={tree.id}
            type="button"
            disabled={Boolean(chosenId)}
            className={
              chosenId && tree === answer
                ? 'is-answer'
                : tree.id === chosenId
                  ? 'is-wrong'
                  : ''
            }
            onClick={() => choose(tree.id)}
          >
            {getText(tree.commonName, language)}
          </button>
        ))}
      </div>
      <div className="quiz__next">
        {chosenId ? (
          <>
            <button type="button" onClick={() => onOpenTree(answer.id)}>
              {labels.learnMore}
            </button>
            <button
              type="button"
              onClick={() => {
                setRound(createRound(remaining, answer))
                setChosenId(undefined)
              }}
            >
              {labels.next}
            </button>
          </>
        ) : null}
      </div>
    </main>
  )
}
