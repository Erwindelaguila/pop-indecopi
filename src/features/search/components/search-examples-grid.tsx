

import { SEARCH_EXAMPLES } from "@/features/search/services/examples-service"
import { APP_TEXTS } from "@/shared/constants/app-config"

interface SearchExamplesGridProps {
  onSelectExample: (query: string) => void
}

export function SearchExamplesGrid({ onSelectExample }: SearchExamplesGridProps) {
  return (
    <div className="mt-8">
      <h3 className="text-sm font-semibold text-gray-700 mb-4">{APP_TEXTS.search.examplesTitle}</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {SEARCH_EXAMPLES.map((example) => (
          <button
            key={example.id}
            onClick={() => onSelectExample(example.query)}
            className="p-3 text-left bg-white hover:bg-indecopi-primary border border-gray-200 hover:border-indecopi-primary rounded-lg transition-all group cursor-pointer"
          >
            <p className="text-sm font-medium text-gray-900 group-hover:text-white transition-colors">{example.title}</p>
            <p className="text-xs text-gray-600 group-hover:text-white mt-1 line-clamp-2 transition-colors">{example.description}</p>
          </button>
        ))}
      </div>
    </div>
  )
}
