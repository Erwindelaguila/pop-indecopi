

import type React from "react"
import { Search } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { useState, useEffect } from "react"
import { ParameterModal } from "./parameter-modal"
import { APP_TEXTS } from "@/shared/constants/app-config"

interface SearchBarProps {
  onSearch: (query: string) => void
  initialQuery?: string
  isLoading?: boolean
}

export function SearchBar({ onSearch, initialQuery = "", isLoading = false }: SearchBarProps) {
  const [query, setQuery] = useState(initialQuery)
  const [activeParam, setActiveParam] = useState<{ param: string; index: number } | null>(null)
  const navigate = useNavigate()

  useEffect(() => {
    setQuery(initialQuery)
  }, [initialQuery])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()

    if (query.trim()) {
      onSearch(query)
      navigate(`/results?q=${encodeURIComponent(query)}`)
    }
  }

  const handleReplaceParameter = (newValue: string) => {
    if (activeParam) {
      let paramCount = 0
      const updatedQuery = query.replace(/\{[^}]+\}/g, (match) => {
        if (paramCount === activeParam.index) {
          paramCount++
          return `{${newValue}}`
        }
        paramCount++
        return match
      })
      setQuery(updatedQuery)
      setActiveParam(null)
    }
  }

  return (
    <>
      <form onSubmit={handleSubmit} className="w-full space-y-3" role="search">
        <div className="relative flex items-center gap-2 bg-white rounded-lg border border-gray-200 p-3 shadow-sm">
          <Search className="w-5 h-5 text-gray-400 flex-shrink-0" aria-hidden="true" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={APP_TEXTS.search.placeholder}
            className="flex-1 outline-none text-sm text-gray-900 placeholder-gray-500"
            aria-label="Búsqueda de resoluciones"
          />
          <button
            type="submit"
            disabled={isLoading || !query.trim()}
            className="px-6 py-2 bg-indecopi-primary hover:bg-indecopi-primary-dark text-white text-sm font-medium rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label={isLoading ? APP_TEXTS.search.buttonSearching : APP_TEXTS.search.buttonSearch}
          >
            {isLoading ? APP_TEXTS.search.buttonSearching : APP_TEXTS.search.buttonSearch}
          </button>
        </div>
      </form>

      {activeParam && (
        <ParameterModal
          parameter={activeParam.param}
          onReplace={handleReplaceParameter}
          onClose={() => setActiveParam(null)}
        />
      )}
    </>
  )
}
