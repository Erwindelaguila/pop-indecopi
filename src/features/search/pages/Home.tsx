import { Header } from "@/shared/components/header"
import { SearchBar } from "@/features/search/components/search-bar"
import { SearchExamplesGrid } from "@/features/search/components/search-examples-grid"
import { ParameterReplacer } from "@/features/search/components/parameter-replacer"
import { useSearch } from "@/features/search/hooks/use-search"
import { useState } from "react"
import { FileText } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { APP_TEXTS } from "@/shared/constants/app-config"

export default function Home() {
  const { search } = useSearch()
  const navigate = useNavigate()
  const [isLoading, setIsLoading] = useState(false)
  const [queryState, setQueryState] = useState("")

  const handleSearch = async (query: string) => {
    setIsLoading(true)
    setQueryState(query)
    await search(query)
    setIsLoading(false)
    navigate(`/results?q=${encodeURIComponent(query)}`)
  }

  const handleSelectExample = (query: string) => {
    setQueryState(query)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-12 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-full mb-6 bg-indecopi-primary-light">
            <FileText className="w-10 h-10 text-indecopi-primary" />
          </div>
          <h2 className="text-3xl font-bold text-gray-900 mb-4">{APP_TEXTS.home.welcome}</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            {APP_TEXTS.home.subtitle}
          </p>
        </div>
        <div className="bg-white rounded-lg border border-gray-200 p-6 md:p-8 mb-8 space-y-6">
          <SearchBar onSearch={handleSearch} initialQuery={queryState} isLoading={isLoading} />

          {queryState && queryState.includes("{") && (
            <ParameterReplacer query={queryState} onQueryChange={setQueryState} />
          )}

          <SearchExamplesGrid onSelectExample={handleSelectExample} />
        </div>
      </main>
    </div>
  )
}
