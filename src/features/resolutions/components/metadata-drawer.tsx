import { X, FileText, FileCode2, Users, Gavel, DollarSign } from "lucide-react"
import type { ResolutionMetadata } from "@/features/resolutions/types"
import { APP_TEXTS } from "@/shared/constants/app-config"
import { Backdrop } from "@/shared/components/ui"
import { useModal } from "@/shared/hooks/use-modal"

interface MetadataDrawerProps {
  metadata: ResolutionMetadata
  isOpen: boolean
  onClose: () => void
}
export function MetadataDrawer({ metadata, isOpen, onClose }: MetadataDrawerProps) {
  const { handleClose } = useModal({ isOpen, onClose })
  
  if (!isOpen) return null

  const { metadata: texts } = APP_TEXTS

  return (
    <>
      <Backdrop onClick={handleClose} />
      <div 
        className="fixed right-0 top-0 h-full w-full max-w-md bg-white shadow-lg z-50 overflow-y-auto"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
      >
        <div className="flex items-center justify-between p-6 border-b border-gray-200 sticky top-0 bg-white z-10">
          <h2 id="drawer-title" className="text-lg font-semibold text-gray-900">{texts.title}</h2>
          <button
            onClick={handleClose}
            className="text-gray-500 hover:text-gray-700 transition-colors"
            aria-label="Close metadata drawer"
            type="button"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-6 space-y-6">
          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <FileText className="w-5 h-5 text-indecopi-primary" />
              {texts.sections.file}
            </h3>
            <div className="space-y-2 text-sm">
              <div>
                <p className="font-medium text-indecopi-label">{texts.labels.name}</p>
                <p className="text-gray-900">{metadata.archivo.nombre}</p>
              </div>
              <div>
                <p className="font-medium text-indecopi-label">{texts.labels.size}</p>
                <p className="text-gray-900">{metadata.archivo.tamaño}</p>
              </div>
              <div>
                <p className="font-medium text-indecopi-label">{texts.labels.creationDate}</p>
                <p className="text-gray-900">{metadata.archivo.fechaCreacion}</p>
              </div>
              <div>
                <p className="font-medium text-indecopi-label">{texts.labels.lastModified}</p>
                <p className="text-gray-900">{metadata.archivo.ultimaModificacion}</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200" />
          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <FileCode2 className="w-5 h-5 text-indecopi-primary" />
              {texts.sections.document}
            </h3>
            <div className="space-y-2 text-sm">
              <div>
                <p className="font-medium text-indecopi-label">{texts.labels.documentType}</p>
                <p className="text-gray-900">{metadata.documento.tipo}</p>
              </div>
              <div>
                <p className="font-medium text-indecopi-label">{texts.labels.fileNumber}</p>
                <p className="text-gray-900">{metadata.documento.numeroExpediente}</p>
              </div>
              <div>
                <p className="font-medium text-indecopi-label">{texts.labels.resolutionBody}</p>
                <p className="text-gray-900">{metadata.documento.organoResolutor}</p>
              </div>
              <div>
                <p className="font-medium text-indecopi-label">{texts.labels.procedureType}</p>
                <p className="text-gray-900">{metadata.documento.tipoProcedimiento}</p>
              </div>
              <div>
                <p className="font-medium text-indecopi-label">{texts.labels.area}</p>
                <p className="text-gray-900">{metadata.documento.area}</p>
              </div>
              <div>
                <p className="font-medium text-indecopi-label">{texts.labels.subarea}</p>
                <p className="text-gray-900">{metadata.documento.subarea}</p>
              </div>
              <div>
                <p className="font-medium text-indecopi-label">{texts.labels.sector}</p>
                <p className="text-gray-900">{metadata.documento.sector}</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200" />

          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Users className="w-5 h-5 text-indecopi-primary" />
              {texts.sections.participants}
            </h3>
            <div className="space-y-2 text-sm">
              <div>
                <p className="font-medium text-indecopi-label">{texts.labels.president}</p>
                <p className="text-gray-900">{metadata.participantes.presidente}</p>
              </div>
              <div>
                <p className="font-medium text-indecopi-label">{texts.labels.specialists}</p>
                <ul className="text-gray-900 list-disc list-inside">
                  {metadata.participantes.especialistas.map((esp) => (
                    <li key={esp}>{esp}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-medium text-indecopi-label">{texts.labels.complainant}</p>
                <p className="text-gray-900">{metadata.participantes.denunciante}</p>
              </div>
              <div>
                <p className="font-medium text-indecopi-label">{texts.labels.defendant}</p>
                <p className="text-gray-900">{metadata.participantes.denunciado}</p>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200" />

          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <Gavel className="w-5 h-5 text-indecopi-primary" />
              {texts.sections.legal}
            </h3>
            <div className="space-y-2 text-sm">
              <div>
                <p className="font-medium text-indecopi-label mb-1">{texts.labels.appliedArticles}</p>
                <ul className="text-gray-900 list-disc list-inside space-y-1">
                  {metadata.aspectosLegales.articulosAplicados.map((art) => (
                    <li key={art}>{art}</li>
                  ))}
                </ul>
              </div>
              <div>
                <p className="font-medium text-indecopi-label mb-2">{texts.labels.legalConcepts}</p>
                <div className="flex flex-wrap gap-2">
                  {metadata.aspectosLegales.conceptosJuridicos.map((concepto) => (
                    <span key={concepto} className="px-3 py-1.5 text-xs font-medium rounded bg-indecopi-primary-light text-indecopi-primary">
                      {concepto}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-200" />

          <div>
            <h3 className="text-base font-semibold text-gray-900 mb-3 flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-indecopi-primary" />
              {texts.sections.sanction}
            </h3>
            <div className="bg-red-50 border border-red-200 rounded-lg p-3 space-y-2">
              <div className="flex justify-between items-center">
                <span className="font-medium text-indecopi-label">{texts.labels.sanctionUIT}</span>
                <span className="text-gray-900 font-semibold">{metadata.sancion.uit} UIT</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="font-medium text-indecopi-label">{texts.labels.sanctionSoles}</span>
                <span className="text-gray-900 font-semibold">S/ {metadata.sancion.soles.toLocaleString()}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
