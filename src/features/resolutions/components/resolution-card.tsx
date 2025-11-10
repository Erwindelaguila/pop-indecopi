

import { useState } from "react"
import type { Resolution } from "@/features/resolutions/types"
import { Calendar, User, Building2, FileText, Eye, Info } from "lucide-react"
import { MetadataDrawer } from "./metadata-drawer"
import { FileViewerModal } from "./file-viewer-modal"
import { metadataService } from "@/features/resolutions/services/metadata-service"
import { APP_TEXTS } from "@/shared/constants/app-config"

interface ResolutionCardProps {
  resolution: Resolution
}
export function ResolutionCard({ resolution }: ResolutionCardProps) {
  const [isMetadataOpen, setIsMetadataOpen] = useState(false)
  const [isFileViewerOpen, setIsFileViewerOpen] = useState(false)
  const metadata = metadataService.getByResolutionId(resolution.id)
  const uniqueCategories = [...new Set(resolution.categories)]

  return (
    <>
      <div className="bg-white border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
        <div className="flex items-start justify-between gap-4 mb-4">
          <div className="flex-1">
            <h3 className="font-bold text-gray-900 text-base">{resolution.number}</h3>
            <div className="flex items-center gap-2 mt-2 text-gray-600 text-sm">
              <Calendar className="w-4 h-4" />
              <span>{resolution.date}</span>
            </div>
          </div>
          <span className="px-3 py-1 bg-gray-100 text-gray-700 text-xs font-medium rounded whitespace-nowrap">
            {resolution.type}
          </span>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4 pb-4 border-b border-gray-200">
          <div>
            <div className="flex items-center gap-2 text-gray-900 font-semibold text-sm mb-1">
              <User className="w-4 h-4" />
              {APP_TEXTS.cards.complainantLabel}
            </div>
            <p className="text-blue-700 text-sm">{resolution.denunciante.name}</p>
          </div>
          <div>
            <div className="flex items-center gap-2 text-gray-900 font-semibold text-sm mb-1">
              <Building2 className="w-4 h-4" />
              {APP_TEXTS.cards.defendantLabel}
            </div>
            <p className="text-blue-700 text-sm">{resolution.denunciado.name}</p>
          </div>
        </div>

        <div className="mb-4">
          <div className="flex items-center gap-2 text-gray-900 font-semibold text-sm mb-2">
            <FileText className="w-4 h-4" />
            {APP_TEXTS.cards.summaryLabel}
          </div>
          <p className="text-gray-700 text-sm">{resolution.sumilla}</p>
        </div>

        <div className="flex flex-wrap gap-2 mb-4">
          {uniqueCategories.map((category) => (
            <span 
              key={`${resolution.id}-${category}`} 
              className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded"
            >
              {category}
            </span>
          ))}
        </div>

        <div className="flex gap-2 pt-4 border-t border-gray-200">
          <button
            onClick={() => setIsFileViewerOpen(true)}
            className="px-4 py-2 bg-indecopi-primary hover:bg-indecopi-primary-dark text-white text-sm font-medium rounded transition-colors flex items-center gap-2 cursor-pointer"
          >
            <Eye className="w-4 h-4" />
            {APP_TEXTS.cards.viewerButton}
          </button>
          <button
            onClick={() => setIsMetadataOpen(true)}
            className="px-4 py-2 border border-gray-300 hover:bg-gray-50 text-gray-700 text-sm font-medium rounded transition-colors flex items-center gap-2 cursor-pointer"
          >
            <Info className="w-4 h-4" />
            {APP_TEXTS.cards.metadataButton}
          </button>
        </div>
      </div>

      {metadata && (
        <MetadataDrawer isOpen={isMetadataOpen} onClose={() => setIsMetadataOpen(false)} metadata={metadata} />
      )}

      <FileViewerModal resolution={resolution} isOpen={isFileViewerOpen} onClose={() => setIsFileViewerOpen(false)} />
    </>
  )
}
