import type { ResolutionMetadata } from '@/features/resolutions/types'

const METADATA_STORAGE: Record<string, ResolutionMetadata> = {
  '1': {
    archivo: {
      nombre: 'RESOLUCIÓN FINAL Nº 0894-2023/SPC-INDECOPI.pdf',
      tamaño: '2.4 MB',
      fechaCreacion: '14 marzo 2023',
      ultimaModificacion: '15 marzo 2023',
    },
    documento: {
      tipo: 'Resolución de Segunda Instancia',
      numeroExpediente: '0123-2023/SPC-INDECOPI',
      organoResolutor: 'Sala Especializada en Protección al Consumidor',
      tipoProcedimiento: 'Ordinario',
      area: 'Protección al Consumidor',
      subarea: 'Servicios bancarios y financieros',
      sector: 'Financiero',
    },
    participantes: {
      presidente: 'Dr. Roberto Silva Chávez',
      especialistas: ['Dr. Carlos Mendoza García', 'Dra. Patricia Ruiz Flores'],
      denunciante: 'Juan Carlos Pérez López',
      denunciado: 'Banco de Crédito del Perú',
    },
    aspectosLegales: {
      articulosAplicados: [
        'Artículo 18 del Código de Protección y Defensa del Consumidor',
        'Artículo 19 del Código de Protección y Defensa del Consumidor',
        'Artículo 108 de la Ley 27444',
      ],
      conceptosJuridicos: ['Idoneidad del servicio', 'Deber de información', 'Medidas correctivas'],
    },
    sancion: {
      uit: 25,
      soles: 127500,
    },
  },
}

class MetadataService {
  private metadata = METADATA_STORAGE

  getByResolutionId(resolutionId: string): ResolutionMetadata | undefined {
    return this.metadata[resolutionId]
  }

  hasMetadata(resolutionId: string): boolean {
    return resolutionId in this.metadata
  }
}

export const metadataService = new MetadataService()
