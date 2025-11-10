export interface Resolution {
  id: string
  number: string
  date: string
  denunciante: {
    name: string
  }
  denunciado: {
    name: string
  }
  sumilla: string
  categories: string[]
  type: string
}

export interface SearchExample {
  id: string
  title: string
  description: string
  query: string
}

export interface ResolutionMetadata {
  archivo: {
    nombre: string
    tamaño: string
    fechaCreacion: string
    ultimaModificacion: string
  }
  documento: {
    tipo: string
    numeroExpediente: string
    organoResolutor: string
    tipoProcedimiento: string
    area: string
    subarea: string
    sector: string
  }
  participantes: {
    presidente: string
    especialistas: string[]
    denunciante: string
    denunciado: string
  }
  aspectosLegales: {
    articulosAplicados: string[]
    conceptosJuridicos: string[]
  }
  sancion: {
    uit: number
    soles: number
  }
}
