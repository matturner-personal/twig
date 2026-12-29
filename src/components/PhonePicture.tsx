import { useState, type CSSProperties } from 'react'
import { getText } from '../i18n'
import {
  getPlateSrcSet,
  plateHeight,
  plateSizes,
  plateWidth,
} from '../images'
import type { Language, Tree } from '../types/tree'

interface PhonePictureProps {
  tree: Tree
  language: Language
  onReady: () => void
}

/** Render with `key={tree.id}`: the picture and chosen label belong to one tree. */
export function PhonePicture({ tree, language, onReady }: PhonePictureProps) {
  const [isReady, setIsReady] = useState(false)
  const [selectedId, setSelectedId] = useState(tree.parts[0]?.id)
  const selectedPart = tree.parts.find((part) => part.id === selectedId)

  return (
    <>
      <div className="phone-plate-area">
        <div className={`phone-plate ${isReady ? 'is-ready' : ''}`}>
          <img
            src={tree.image}
            srcSet={getPlateSrcSet(tree.image)}
            sizes={plateSizes}
            width={plateWidth}
            height={plateHeight}
            alt={getText(tree.altText ?? tree.commonName, language)}
            className="twig-stage__image"
            onLoad={() => {
              setIsReady(true)
              onReady()
            }}
          />
          <div className="annotation-layer">
            <svg className="annotation__line" aria-hidden="true">
              {tree.parts.map((part) => (
                <line
                  key={part.id}
                  x1={`${part.labelX}%`}
                  y1={`${part.labelY}%`}
                  x2={`${part.x}%`}
                  y2={`${part.y}%`}
                />
              ))}
            </svg>
            {tree.parts.map((part) => (
              <div
                key={part.id}
                className={part.id === selectedId ? 'part is-selected' : 'part'}
                style={
                  {
                    '--target-x': `${part.x}%`,
                    '--target-y': `${part.y}%`,
                    '--label-x': `${part.labelX}%`,
                    '--label-y': `${part.labelY}%`,
                  } as CSSProperties
                }
              >
                <span
                  className="annotation__target"
                  aria-hidden="true"
                  onClick={() => setSelectedId(part.id)}
                />
                <button
                  type="button"
                  className="annotation__label"
                  aria-pressed={part.id === selectedId}
                  onClick={() => setSelectedId(part.id)}
                >
                  <strong>{getText(part.label, language)}</strong>
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
      {selectedPart ? (
        <p className="part-note" aria-live="polite">
          <strong>{getText(selectedPart.label, language)}</strong>
          {getText(selectedPart.shortDescription, language)}
        </p>
      ) : null}
    </>
  )
}
