import type { Resolution } from '@/features/resolutions/types'

const MOCK_RESOLUTIONS: Resolution[] = [
  {
    id: '1',
    number: 'RESOLUCIÓN FINAL Nº 0894-2023/SPC-INDECOPI',
    date: '14 mar 2023',
    denunciante: {
      name: 'Juan Carlos Pérez López',
    },
    denunciado: {
      name: 'Banco de Crédito del Perú',
    },
    sumilla:
      'Falta de idoneidad en servicio de crédito vehicular. Cobro de comisiones no autorizadas y cambio unilateral de condiciones contractuales.',
    categories: ['Financiero', 'Servicios bancarios y financieros'],
    type: 'Ordinario',
  },
  {
    id: '2',
    number: 'RESOLUCIÓN FINAL Nº 1245-2023/SPC-INDECOPI',
    date: '21 abr 2023',
    denunciante: {
      name: 'María Fernanda Rojas',
    },
    denunciado: {
      name: 'Telefónica del Perú S.A.A.',
    },
    sumilla:
      'Interrupción del servicio de internet por más de 15 días sin justificación. Negativa a devolver montos cobrados durante el período sin servicio.',
    categories: ['Telecomunicaciones', 'Servicios de Internet'],
    type: 'Sumariísimo',
  },
  {
    id: '3',
    number: 'RESOLUCIÓN FINAL Nº 0896-2023/SPC-INDECOPI',
    date: '16 mar 2023',
    denunciante: {
      name: 'Carlos Rodríguez Mendez',
    },
    denunciado: {
      name: 'Centro Comercial La Rambla',
    },
    sumilla: 'Incumplimiento en resolución de reclamos de servicios. Demora en atención al cliente.',
    categories: ['Comercio', 'Servicios'],
    type: 'Extraordinario',
  },
  {
    id: '4',
    number: 'RESOLUCIÓN FINAL Nº 0897-2023/SPC-INDECOPI',
    date: '17 mar 2023',
    denunciante: {
      name: 'Ana Martinez Flores',
    },
    denunciado: {
      name: 'Aerolínea Nacional del Perú',
    },
    sumilla: 'Incumplimiento de condiciones de viaje. Cancelación de vuelos sin compensación adecuada.',
    categories: ['Transporte', 'Servicios aéreos'],
    type: 'Ordinario',
  },
  {
    id: '5',
    number: 'RESOLUCIÓN FINAL Nº 0898-2023/SPC-INDECOPI',
    date: '18 mar 2023',
    denunciante: {
      name: 'Pedro Sánchez González',
    },
    denunciado: {
      name: 'Farmacia Internacional Ltda',
    },
    sumilla:
      'Venta de medicamentos sin verificación de prescripción médica. Falta de información sobre contraindicaciones.',
    categories: ['Salud', 'Farmacéutico'],
    type: 'Ordinario',
  },
  {
    id: '6',
    number: 'RESOLUCIÓN FINAL Nº 0899-2023/SPC-INDECOPI',
    date: '19 mar 2023',
    denunciante: {
      name: 'Empresa XYZ S.A.C.',
    },
    denunciado: {
      name: 'Banco de la República',
    },
    sumilla: 'Cobro de comisiones no informadas en cuenta corriente. Falta de idoneidad en servicios bancarios.',
    categories: ['Financiero', 'Servicios bancarios y financieros'],
    type: 'Ordinario',
  },
  {
    id: '7',
    number: 'RESOLUCIÓN 1977-2023/SPC-INDECOPI',
    date: '17 jul 2023',
    denunciante: {
      name: 'Asociación Peruana de Consumidores y Usuarios (ASPEC)',
    },
    denunciado: {
      name: 'Mayorsa S.A. (Mayorsa - Maxi Ahorro)',
    },
    sumilla:
      'Se revoca la resolución apelada y se declara fundada la denuncia respecto de que la proveedora comercializó en sus distintos establecimientos (sucursales de Mayorsa y Maxi Ahorro ubicadas en algunas zonas de Lima y Callao) diversos productos enlatados que presentaban golpes y abolladuras, cuyo consumo podría ser nocivo para la salud. Sanción: 15 UIT.',
    categories: ['Protección al Consumidor', 'Inocuidad de alimentos'],
    type: 'Ordinario',
  },
]

class ResolutionService {
  private resolutions: Resolution[] = MOCK_RESOLUTIONS

  getAll(): Resolution[] {
    return this.resolutions
  }

  getById(id: string): Resolution | undefined {
    return this.resolutions.find((r) => r.id === id)
  }

  search(query: string): Resolution[] {
    if (!query.trim()) return []

    const lowerQuery = query.toLowerCase()
    
    return this.resolutions.filter((resolution) => {
      const searchableText = `
        ${resolution.number}
        ${resolution.denunciante.name}
        ${resolution.denunciado.name}
        ${resolution.sumilla}
        ${resolution.categories.join(' ')}
        ${resolution.type}
      `.toLowerCase()

      return searchableText.includes(lowerQuery)
    })
  }
}
export const resolutionService = new ResolutionService()
