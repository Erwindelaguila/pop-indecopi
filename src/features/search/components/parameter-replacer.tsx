

import { useState } from "react"
import { X } from "lucide-react"
import { parseQueryParts, replaceParameter } from "@/shared/utils/query-parser"
import { PARAMETER_OPTIONS } from "@/shared/constants/parameters"

interface ParameterReplacerProps {
  query: string
  onQueryChange: (newQuery: string) => void
}

export function ParameterReplacer({ query, onQueryChange }: ParameterReplacerProps) {
  const [expandedParam, setExpandedParam] = useState<string | null>(null)
  const [paramValues, setParamValues] = useState<Record<string, string>>({})

  const parts = parseQueryParts(query)
  const hasParameters = parts.some(p => p.type === 'param')

  const handleReplaceParameter = (param: string, newValue: string) => {
    if (!newValue.trim()) return

    const updatedQuery = replaceParameter(query, param, newValue)
    onQueryChange(updatedQuery)
    setParamValues({ ...paramValues, [param]: newValue })
    setExpandedParam(null)
  }

  if (!hasParameters) {
    return null
  }

  return (
    <div className="space-y-4">
      <div className="bg-gray-100 rounded-lg p-4" role="region" aria-label="Vista previa de búsqueda con parámetros">
        <div className="flex flex-wrap items-center gap-2">
          {parts.map((part, idx) => {
            if (part.type === "param") {
              return (
                <button
                  key={idx}
                  onClick={() => setExpandedParam(expandedParam === part.value ? null : part.value)}
                  className="px-3 py-1 bg-indecopi-secondary hover:bg-indecopi-secondary-dark text-white text-sm font-medium rounded transition-colors cursor-pointer"
                  aria-label={`Reemplazar parámetro ${part.value}`}
                  aria-expanded={expandedParam === part.value}
                  type="button"
                >
                  {part.value}
                </button>
              )
            }
            return (
              <span key={idx} className="text-gray-700 text-sm">
                {part.value}
              </span>
            )
          })}
        </div>
      </div>

      {expandedParam && (
        <div className="bg-white rounded-lg p-4 border border-gray-200 space-y-3" role="region" aria-label={`Opciones para reemplazar ${expandedParam}`}>
          <div className="flex items-center justify-between">
            <h3 className="font-medium text-gray-900">Reemplazar: {expandedParam}</h3>
            <button 
              onClick={() => setExpandedParam(null)} 
              className="text-gray-400 hover:text-gray-600"
              aria-label="Cerrar panel de opciones"
              type="button"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {PARAMETER_OPTIONS[expandedParam] && (
            <div className="flex flex-wrap gap-2" role="group" aria-label="Opciones predefinidas">
              {PARAMETER_OPTIONS[expandedParam].map((option) => (
                <button
                  key={option}
                  onClick={() => handleReplaceParameter(expandedParam, option)}
                  className="px-3 py-1.5 bg-white border border-gray-300 text-gray-700 text-sm rounded transition-all hover:bg-indecopi-primary hover:border-indecopi-primary hover:text-white cursor-pointer"
                  type="button"
                >
                  {option}
                </button>
              ))}
            </div>
          )}

          <input
            type="text"
            placeholder="O escribe tu propio valor..."
            value={paramValues[expandedParam] || ""}
            onChange={(e) => {
              const value = e.target.value
              setParamValues({ ...paramValues, [expandedParam]: value })
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" && e.currentTarget.value.trim()) {
                handleReplaceParameter(expandedParam, e.currentTarget.value)
              }
            }}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm outline-none focus:border-indecopi-secondary focus:ring-1 focus:ring-indecopi-secondary"
            aria-label={`Valor personalizado para ${expandedParam}`}
          />
        </div>
      )}
    </div>
  )
}
