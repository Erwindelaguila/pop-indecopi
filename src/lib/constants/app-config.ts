export const APP_CONFIG = {
  name: 'Archivo de Resoluciones Indecopi',
  description: 'Búsqueda Inteligente de Protección al Consumidor',
  resultsPerPage: 10,
  maxSearchLength: 500,
  pdfSampleUrl: 'https://indecopi-insight.lovable.app/resolucion-sample.pdf',
} as const

export const APP_TEXTS = {
  home: {
    welcome: 'Bienvenido al Archivo de Resoluciones',
    subtitle: 'Utiliza la búsqueda inteligente para encontrar resoluciones de Indecopi. Puedes usar lenguaje natural o seleccionar uno de los ejemplos proporcionados.',
  },
  results: {
    title: 'Resultados de búsqueda',
    noResults: 'No se encontraron resoluciones que coincidan con tu búsqueda.',
    emptyState: 'Realiza una búsqueda para ver resultados.',
    downloadButton: 'Descargar resultados (.zip)',
  },
  search: {
    placeholder: 'Describe el caso que buscas o utiliza un ejemplo...',
    buttonSearch: 'Buscar',
    buttonSearching: 'Buscando...',
    examplesTitle: 'Ejemplos de búsqueda:',
  },
  metadata: {
    title: 'Metadatos de la Resolución',
    sections: {
      file: 'Información del Archivo',
      document: 'Información del Documento',
      participants: 'Participantes',
      legal: 'Aspectos Legales',
      sanction: 'Sanción Impuesta',
    },
    labels: {
      name: 'Nombre:',
      size: 'Tamaño:',
      creationDate: 'Fecha de creación:',
      lastModified: 'Última modificación:',
      documentType: 'Tipo de Documento:',
      fileNumber: 'Número de Expediente:',
      resolutionBody: 'Órgano Resolutor:',
      procedureType: 'Tipo de Procedimiento:',
      area: 'Área:',
      subarea: 'Subárea:',
      sector: 'Sector:',
      president: 'Presidente:',
      specialists: 'Especialistas:',
      complainant: 'Denunciante:',
      defendant: 'Denunciado:',
      appliedArticles: 'Artículos Aplicados:',
      legalConcepts: 'Conceptos Jurídicos Clave:',
      sanctionUIT: 'En UIT:',
      sanctionSoles: 'En Soles:',
    },
  },
  cards: {
    viewerButton: 'Visor de archivo',
    metadataButton: 'Metadatos',
    complainantLabel: 'Denunciante:',
    defendantLabel: 'Denunciado:',
    summaryLabel: 'Sumilla:',
  },
  viewer: {
    close: 'Cerrar',
    resolutionTitle: 'RESOLUCIÓN FINAL Nº',
    loading: 'Cargando documento...',
    errorTitle: 'Error al cargar el documento',
    errorMessage: 'No se pudo cargar el PDF. Por favor, intenta nuevamente.',
    retry: 'Reintentar',
  },
  paramModal: {
    title: 'Reemplazar parámetro',
    placeholder: 'Valor...',
    cancel: 'Cancelar',
    replace: 'Reemplazar',
  },
} as const

export const ROUTES = {
  home: '/',
  results: '/results',
} as const
