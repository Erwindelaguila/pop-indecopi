interface BackdropProps {
  onClick?: () => void
  className?: string
}

export function Backdrop({ onClick, className = '' }: BackdropProps) {
  return (
    <div
      className={`fixed inset-0 bg-black/50 z-40 transition-opacity ${className}`}
      onClick={onClick}
      aria-hidden="true"
    />
  )
}
