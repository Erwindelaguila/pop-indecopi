import { Header } from "@/shared/components/header"
import { SearchBar } from "@/features/search/components/search-bar"
import { ParameterReplacer } from "@/features/search/components/parameter-replacer"
import { ResolutionCard } from "@/features/resolutions/components/resolution-card"
import { useSearch } from "@/features/search/hooks/use-search"
import { useEffect, useState } from "react"
import { Download } from "lucide-react"
import { toast } from "sonner"
import { useSearchParams } from "react-router-dom"
import { APP_TEXTS } from "@/shared/constants/app-config"

export default function ResultsPage() {
  const [searchParams] = useSearchParams()
  const { results, isLoading, search } = useSearch()
  const [isInitialized, setIsInitialized] = useState(false)
  const [queryState, setQueryState] = useState("")

  const query = searchParams.get("q")
  const resultCount = results.length
  const hasResults = resultCount > 0
  const resultText = hasResults 
    ? `${resultCount} resolución${resultCount === 1 ? "" : "es"} encontrada${resultCount === 1 ? "" : "s"}`
    : "No se encontraron resoluciones"

  useEffect(() => {
    const query = searchParams.get("q")
    if (query && !isInitialized) {
      setQueryState(query)
      search(query)
      setIsInitialized(true)
    }
  }, [searchParams, search, isInitialized])

  const handleSearch = async (query: string) => {
    setQueryState(query)
    await search(query)
  }

  const handleDownload = () => {
    const count = results.length
    toast.success(`Preparando descarga de ${count} resoluciones en formato ZIP`)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        <div className="bg-white rounded-lg border border-gray-200 p-6 mb-8 space-y-6">
          <SearchBar onSearch={handleSearch} initialQuery={queryState} isLoading={isLoading} />
          
          {queryState && queryState.includes("{") && (
            <ParameterReplacer query={queryState} onQueryChange={setQueryState} />
          )}
        </div>

        <div>
          <div className="flex items-center justify-between mb-6">
            <div>
              <h2 className="text-2xl font-bold text-gray-900 mb-1">{APP_TEXTS.results.title}</h2>
              <p className="text-sm text-gray-600">{resultText}</p>
            </div>
            
            {hasResults && (
              <button
                onClick={handleDownload}
                className="flex items-center gap-2 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors text-sm font-medium cursor-pointer"
              >
                <Download className="w-4 h-4" />
                {APP_TEXTS.results.downloadButton}
              </button>
            )}
          </div>

          {hasResults ? (
            <div className="space-y-4">
              {results.map((resolution) => (
                <ResolutionCard key={resolution.id} resolution={resolution} />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg border border-gray-200 p-12 text-center">
              <p className="text-gray-600">
                {query
                  ? APP_TEXTS.results.noResults
                  : APP_TEXTS.results.emptyState}
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  )
}
