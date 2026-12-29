import type { CSSProperties } from 'react'
import { getText } from '../i18n'
import type { Language, TreePart } from '../types/tree'

interface AnnotationProps {
  part: TreePart
  language: Language
}

/** Visual only: the same text is available to screen readers in the plate key. */
export function Annotation({ part, language }: AnnotationProps) {
  const style = {
    '--target-x': `${part.x}%`,
    '--target-y': `${part.y}%`,
    '--label-x': `${part.labelX}%`,
    '--label-y': `${part.labelY}%`,
  } as CSSProperties

  return (
    <div className="annotation" style={style}>
      <svg
        className="annotation__line"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        focusable="false"
      >
        <line
          x1={part.labelX}
          y1={part.labelY}
          x2={part.x}
          y2={part.y}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span className="annotation__target" />
      <span className="annotation__label">
        <strong>{getText(part.label, language)}</strong>
        <span>{getText(part.shortDescription, language)}</span>
      </span>
    </div>
  )
}
