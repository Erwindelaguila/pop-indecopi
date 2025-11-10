'use client'

import { useState, useCallback } from 'react'
import type { Resolution } from '@/features/resolutions/types'
import { resolutionService } from '@/features/resolutions/services/resolution-service'

interface UseSearchReturn {
  results: Resolution[]
  isLoading: boolean
  error: string | null
  resultCount: number
  search: (query: string) => Promise<void>
  clearResults: () => void
}

export const useSearch = (): UseSearchReturn => {
  const [results, setResults] = useState<Resolution[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [resultCount, setResultCount] = useState(0)

  const search = useCallback(async (query: string) => {

    if (!query.trim()) {
      setResults([])
      setResultCount(0)
      setError(null)
      return
    }

    setIsLoading(true)
    setError(null)

    try {

      await new Promise((resolve) => setTimeout(resolve, 300))
      const cleanQuery = query.replace(/\{[^}]+\}/g, '').trim()
      const searchResults = resolutionService.search(cleanQuery)
      const finalResults = searchResults.length > 0 ? searchResults : resolutionService.getAll()

      setResults(finalResults)
      setResultCount(finalResults.length)
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Error al realizar la búsqueda'
      setError(errorMessage)
      setResults([])
      setResultCount(0)
    } finally {
      setIsLoading(false)
    }
  }, [])

  const clearResults = useCallback(() => {
    setResults([])
    setResultCount(0)
    setError(null)
  }, [])

  return { 
    results, 
    isLoading, 
    error,
    resultCount, 
    search,
    clearResults,
  }
}
