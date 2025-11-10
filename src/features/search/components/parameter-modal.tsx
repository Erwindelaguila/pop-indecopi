"use client"

import type React from "react"
import { X } from "lucide-react"
import { useState } from "react"
import { APP_TEXTS } from "@/shared/constants/app-config"
import { Backdrop } from "@/shared/components/ui"
import { useModal } from "@/shared/hooks/use-modal"

interface ParameterModalProps {
  parameter: string
  onClose: () => void
  onReplace: (value: string) => void
}
export function ParameterModal({ parameter, onReplace, onClose }: ParameterModalProps) {
  const [value, setValue] = useState("")
  const { handleClose } = useModal({ isOpen: true, onClose })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (value.trim()) {
      onReplace(value)
      setValue("")
    }
  }

  return (
    <>
      <Backdrop onClick={handleClose} />

      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-4"
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
      >
        <div className="bg-white rounded-lg shadow-lg max-w-md w-full">
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            <h2 id="modal-title" className="text-lg font-semibold text-gray-900">{APP_TEXTS.paramModal.title}</h2>
            <button
              onClick={handleClose}
              className="text-gray-500 hover:text-gray-700 transition-colors"
              aria-label="Close modal"
              type="button"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Ingresa el valor para <span className="font-semibold">{parameter}</span>
              </label>
              <input
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                placeholder={APP_TEXTS.paramModal.placeholder}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                autoFocus
              />
            </div>

            <div className="flex gap-2 justify-end pt-4">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 text-gray-700 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                {APP_TEXTS.paramModal.cancel}
              </button>
              <button
                type="submit"
                className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded-lg transition-colors"
              >
                {APP_TEXTS.paramModal.replace}
              </button>
            </div>
          </form>
        </div>
      </div>
    </>
  )
}
