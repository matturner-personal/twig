interface ShuffleButtonProps {
  label: string
  onShuffle: () => void
  disabled?: boolean
}

export function ShuffleButton({
  label,
  onShuffle,
  disabled = false,
}: ShuffleButtonProps) {
  return (
    <button
      type="button"
      className="shuffle-button"
      onClick={onShuffle}
      disabled={disabled}
      aria-label={label}
    >
      {label}
    </button>
  )
}
