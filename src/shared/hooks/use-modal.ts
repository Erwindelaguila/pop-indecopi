import { useEffect, useCallback } from 'react'

interface UseModalOptions {
  isOpen: boolean
  onClose: () => void
  closeOnEscape?: boolean
  lockScroll?: boolean
}
export function useModal({ 
  isOpen, 
  onClose, 
  closeOnEscape = true,
  lockScroll = true 
}: UseModalOptions) {
  
  const handleClose = useCallback(() => {
    onClose()
  }, [onClose])

  useEffect(() => {
    if (!closeOnEscape || !isOpen) return

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        handleClose()
      }
    }

    document.addEventListener('keydown', handleEscape)
    return () => document.removeEventListener('keydown', handleEscape)
  }, [isOpen, handleClose, closeOnEscape])

  useEffect(() => {
    if (!lockScroll || !isOpen) return
    const originalOverflow = document.body.style.overflow
    const originalPaddingRight = document.body.style.paddingRight
    
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth
    
    document.body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`
    }
    return () => {
      document.body.style.overflow = originalOverflow
      document.body.style.paddingRight = originalPaddingRight
    }
  }, [isOpen, lockScroll])

  return { handleClose }
}
