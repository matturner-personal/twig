import { useEffect, useState } from 'react'
import { Annotation } from './Annotation'
import { ComingSoonTwig } from './ComingSoonTwig'
import { getText, uiText } from '../i18n'
import type { Language, Tree } from '../types/tree'

interface TwigStageProps {
  tree: Tree
  language: Language
}

export function TwigStage({ tree, language }: TwigStageProps) {
  const [imageFailed, setImageFailed] = useState(false)
  const hasImage = tree.imageReady && tree.image.length > 0 && !imageFailed

  useEffect(() => {
    setImageFailed(false)
  }, [tree.image])

  if (!hasImage) {
    return (
      <figure className="twig-stage twig-stage--pending">
        <ComingSoonTwig tree={tree} language={language} />
      </figure>
    )
  }

  return (
    <figure className="twig-stage">
      <div className="twig-stage__plate">
        <img
          src={tree.image}
          alt={
            tree.altText
              ? getText(tree.altText, language)
              : `Botanical illustration of ${getText(
                  tree.commonName,
                  language,
                )} twig details.`
          }
          className="twig-stage__image"
          decoding="async"
          onError={() => setImageFailed(true)}
        />
        <div className="annotation-layer" aria-label="Illustration annotations">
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
