import { useState } from 'react'
import { uiText } from '../i18n'
import type { Language } from '../types/tree'
import { isLeftOut, setLeftOut } from '../visits'

interface VisitNoteProps {
  language: Language
}

export function VisitNote({ language }: VisitNoteProps) {
  const [leftOut, setChoice] = useState(isLeftOut)
  const labels = uiText[language].visits

  const change = () => {
    setLeftOut(!leftOut)
    setChoice(!leftOut)
  }

  return (
    <details className="visit-note">
      <summary>{labels.title}</summary>
      {labels.note}{' '}
      <button type="button" onClick={change}>
        {leftOut ? labels.countAgain : labels.leaveOut}
      </button>
    </details>
  )
}
