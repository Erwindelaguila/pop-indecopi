'use client'

import { useState, useCallback } from 'react'
import { parseQueryParts, replaceParameter, hasParameters } from '@/shared/utils/query-parser'
import type { QueryPart } from '@/shared/utils/query-parser'

interface UseQueryParametersReturn {
  query: string
  queryParts: QueryPart[]
  hasParams: boolean
  expandedParam: string | null
  paramValues: Record<string, string>
  setQuery: (query: string) => void
  toggleParam: (param: string) => void
  replaceParam: (param: string, value: string) => void
  clearParam: (param: string) => void
}

export function useQueryParameters(initialQuery = ''): UseQueryParametersReturn {
  const [query, setQuery] = useState(initialQuery)
  const [expandedParam, setExpandedParam] = useState<string | null>(null)
  const [paramValues, setParamValues] = useState<Record<string, string>>({})

  const queryParts = parseQueryParts(query)
  const hasParams = hasParameters(query)

  const toggleParam = useCallback((param: string) => {
    setExpandedParam((current) => (current === param ? null : param))
  }, [])

  const replaceParam = useCallback(
    (param: string, value: string) => {
      if (!value.trim()) return

      const updatedQuery = replaceParameter(query, param, value)
      setQuery(updatedQuery)
      setParamValues((prev) => ({ ...prev, [param]: value }))
      setExpandedParam(null)
    },
    [query]
  )

  const clearParam = useCallback((param: string) => {
    setParamValues((prev) => {
      const updated = { ...prev }
      delete updated[param]
      return updated
    })
  }, [])

  return {
    query,
    queryParts,
    hasParams,
    expandedParam,
    paramValues,
    setQuery,
    toggleParam,
    replaceParam,
    clearParam,
  }
}
