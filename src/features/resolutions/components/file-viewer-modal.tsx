

import { useEffect, useRef, useState, useCallback } from "react"
import { X, AlertCircle, Loader2 } from "lucide-react"
import type { Resolution } from "@/features/resolutions/types"
import { APP_TEXTS, APP_CONFIG } from "@/shared/constants/app-config"
import { Backdrop } from "@/shared/components/ui"
import { useModal } from "@/shared/hooks/use-modal"

interface FileViewerModalProps {
  resolution: Resolution
  isOpen: boolean
  onClose: () => void
}

export function FileViewerModal({ resolution, isOpen, onClose }: FileViewerModalProps) {
  const modalRef = useRef<HTMLDivElement>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [hasError, setHasError] = useState(false)
  
  const handleClose = useCallback(() => {
    setIsLoading(true)
    setHasError(false)
    onClose()
  }, [onClose])

  useModal({ isOpen, onClose: handleClose })

  useEffect(() => {
    if (isOpen && modalRef.current) {
      modalRef.current.focus()
    }
  }, [isOpen])

  const handleIframeLoad = useCallback(() => {
    setIsLoading(false)
    setHasError(false)
  }, [])

  const handleIframeError = useCallback(() => {
    setIsLoading(false)
    setHasError(true)
  }, [])

  if (!isOpen) return null

  const pdfUrl = APP_CONFIG.pdfSampleUrl

  return (
    <>
      <Backdrop onClick={handleClose} />
      <div 
        ref={modalRef}
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        tabIndex={-1}
      >
        <div className="bg-white rounded-lg shadow-2xl w-full max-w-6xl h-[85vh] sm:h-[90vh] flex flex-col relative">
          <div className="flex items-center justify-between p-3 sm:p-4 border-b border-gray-200">
            <h2 
              id="modal-title" 
              className="text-base sm:text-lg font-semibold text-gray-900 truncate pr-2"
            >
              {resolution.number}
            </h2>
            <button
              onClick={handleClose}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors text-gray-500 hover:text-gray-700 flex-shrink-0"
              aria-label={APP_TEXTS.viewer.close}
              type="button"
            >
              <X className="h-5 w-5 sm:h-6 sm:w-6" />
            </button>
          </div>
          <div className="flex-1 overflow-hidden bg-gray-100 p-3 sm:p-6 relative">
            {isLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-100 z-10">
                <div className="flex flex-col items-center gap-3">
                  <Loader2 className="h-8 w-8 animate-spin text-indecopi-primary" />
                  <p className="text-sm text-gray-600">{APP_TEXTS.viewer.loading}</p>
                </div>
              </div>
            )}
            {hasError ? (
              <div className="absolute inset-0 flex items-center justify-center bg-gray-50 z-10">
                <div className="flex flex-col items-center gap-4 text-center p-6">
                  <AlertCircle className="h-12 w-12 text-red-500" />
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      {APP_TEXTS.viewer.errorTitle}
                    </h3>
                    <p className="text-sm text-gray-600 mb-4">
                      {APP_TEXTS.viewer.errorMessage}
                    </p>
                    <button
                      onClick={() => {
                        setHasError(false)
                        setIsLoading(true)
                      }}
                      className="px-4 py-2 bg-indecopi-primary text-white rounded-lg hover:bg-indecopi-primary-dark transition-colors"
                      type="button"
                    >
                      {APP_TEXTS.viewer.retry}
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <iframe
                src={pdfUrl}
                className="w-full h-full border-0 rounded-lg"
                title={`${APP_TEXTS.viewer.resolutionTitle}${resolution.number}`}
                loading="lazy"
                onLoad={handleIframeLoad}
                onError={handleIframeError}
              />
            )}
          </div>
        </div>
      </div>
    </>
  )
}
