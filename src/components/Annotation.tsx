import type { CSSProperties } from 'react'
import { getText } from '../i18n'
import type { Language, TreePart } from '../types/tree'

interface AnnotationProps {
  part: TreePart
  language: Language
}

export function Annotation({ part, language }: AnnotationProps) {
  const labelX = part.labelX
  const labelY = part.labelY
  const mobileLabelX = part.mobileLabelX ?? labelX
  const mobileLabelY = part.mobileLabelY ?? labelY
  const lineStartX = labelX + (labelX < part.x ? 8 : -8)
  const lineStartY = labelY

  const style = {
    '--target-x': `${part.x}%`,
    '--target-y': `${part.y}%`,
    '--label-x': `${labelX}%`,
    '--label-y': `${labelY}%`,
    '--mobile-label-x': `${mobileLabelX}%`,
    '--mobile-label-y': `${mobileLabelY}%`,
  } as CSSProperties

  return (
    <div
      className="annotation"
      style={style}
      aria-label={`${getText(part.label, language)}: ${getText(
        part.shortDescription,
        language,
      )}`}
    >
      <svg
        className="annotation__line"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
        focusable="false"
      >
        <line
          x1={lineStartX}
          y1={lineStartY}
          x2={part.x}
          y2={part.y}
          vectorEffect="non-scaling-stroke"
        />
      </svg>
      <span className="annotation__target" aria-hidden="true" />
      <span className="annotation__label">
        <strong>{getText(part.label, language)}</strong>
        <span>{getText(part.shortDescription, language)}</span>
      </span>
    </div>
  )
}
