import { useState } from 'react'
import { Annotation } from './Annotation'
import { ComingSoonTwig } from './ComingSoonTwig'
import { getText, uiText } from '../i18n'
import {
  getPlateSrcSet,
  plateHeight,
  plateSizes,
  plateWidth,
} from '../images'
import type { Language, Tree } from '../types/tree'

interface TwigStageProps {
  tree: Tree
  language: Language
  onReady: () => void
}

type ImageState = 'loading' | 'ready' | 'failed'

/** Render with `key={tree.id}` so each tree starts with a fresh image state. */
export function TwigStage({ tree, language, onReady }: TwigStageProps) {
  const [imageState, setImageState] = useState<ImageState>('loading')
  const hasImage =
    tree.imageReady && tree.image.length > 0 && imageState !== 'failed'

  if (!hasImage) {
    return (
      <figure className="twig-stage twig-stage--pending">
        <ComingSoonTwig tree={tree} language={language} />
      </figure>
    )
  }

  return (
    <figure className="twig-stage">
      <div className={`twig-stage__plate is-${imageState}`}>
        <img
          src={tree.image}
          srcSet={getPlateSrcSet(tree.image)}
          sizes={plateSizes}
          width={plateWidth}
          height={plateHeight}
          alt={getText(tree.altText ?? tree.commonName, language)}
          className="twig-stage__image"
          fetchPriority="high"
          onLoad={() => {
            setImageState('ready')
            onReady()
          }}
          onError={() => setImageState('failed')}
        />
        <div className="annotation-layer" aria-hidden="true">
          {tree.parts.map((part) => (
            <Annotation key={part.id} part={part} language={language} />
          ))}
        </div>
      </div>
      {tree.parts.length === 0 ? (
        <figcaption className="stage-note">
          {uiText[language].missingLabels}
        </figcaption>
      ) : null}
    </figure>
  )
}
