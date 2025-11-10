import { FileText } from "lucide-react"
import { useNavigate } from "react-router-dom"
import { APP_CONFIG } from "@/shared/constants/app-config"

export function Header() {
  const navigate = useNavigate()

  const handleLogoClick = () => {
    navigate("/")
  }

  return (
    <header className="border-b border-gray-200 bg-white sticky top-0 z-10">
      <div className="max-w-7xl mx-auto px-4 py-4 sm:px-6 lg:px-8">
        <button
          className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition-opacity w-full text-left"
          onClick={handleLogoClick}
          aria-label="Ir a la página de inicio"
          type="button"
        >
          <div className="flex items-center justify-center w-10 h-10 rounded bg-indecopi-primary">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-gray-900">{APP_CONFIG.name}</h1>
            <p className="text-xs text-gray-600">{APP_CONFIG.description}</p>
          </div>
        </button>
      </div>
    </header>
  )
}
