import type { SearchExample } from "@/features/search/types"

export const SEARCH_EXAMPLES: SearchExample[] = [
  {
    id: "1",
    title: "Resoluciones del área de {área}",
    description:
      "Encuéntrame resoluciones del área de {área} donde se sancionó a {denunciado} por reclamó sobre {sumilla} los últimos {período_en_años} años.",
    query:
      "Encuéntrame resoluciones del área de {área} donde se sancionó a {denunciado} por reclamó sobre {sumilla} los últimos {período_en_años} años.",
  },
  {
    id: "2",
    title: "Casos de tipo de procedimiento",
    description:
      "Muéstrame casos de {tipo_de_procedimiento} relacionados con {sumilla} en el sector {sector_o_actividad_del_denunciado}.",
    query:
      "Muéstrame casos de {tipo_de_procedimiento} relacionados con {sumilla} en el sector {sector_o_actividad_del_denunciado}.",
  },
  {
    id: "3",
    title: "Resoluciones de tipo de procedimiento",
    description:
      "Encuéntrame resoluciones de {tipo_de_procedimiento} donde se discutió el deber de información en {subarea}.",
    query:
      "Encuéntrame resoluciones de {tipo_de_procedimiento} donde se discutió el deber de información en {subarea}.",
  },
  {
    id: "4",
    title: "Busca el expediente",
    description:
      "Busca el expediente {numero_de_expediente} y muéstrame casos similares en el sector {sector_o_actividad_del_denunciado}.",
    query:
      "Busca el expediente {numero_de_expediente} y muéstrame casos similares en el sector {sector_o_actividad_del_denunciado}.",
  },
  {
    id: "5",
    title: "Quiero ver todas las denuncias",
    description:
      "Quiero ver todas las denuncias de {denunciante} contra empresas del sector {sector_o_actividad_del_denunciado} relacionadas con {subarea}.",
    query:
      "Quiero ver todas las denuncias de {denunciante} contra empresas del sector {sector_o_actividad_del_denunciado} relacionadas con {subarea}.",
  },
  {
    id: "6",
    title: "Busca resoluciones donde se aplicaron",
    description:
      "Busca resoluciones donde se aplicaron medidas correctivas en casos de {subarea} durante los últimos {período_en_años} años.",
    query:
      "Busca resoluciones donde se aplicaron medidas correctivas en casos de {subarea} durante los últimos {período_en_años} años.",
  },
  {
    id: "7",
    title: "Busca precedentes sobre {sumilla}",
    description: "Busca precedentes sobre {sumilla} emitidos en el área de {area} con sanciones superiores a 10 UIT.",
    query: "Busca precedentes sobre {sumilla} emitidos en el área de {area} con sanciones superiores a 10 UIT.",
  },
  {
    id: "8",
    title: "Encuentra resoluciones donde {denunciado}",
    description: "Encuentra resoluciones donde {denunciado} fue sancionado por incumplimientos en {subarea}.",
    query: "Encuentra resoluciones donde {denunciado} fue sancionado por incumplimientos en {subarea}.",
  },
  {
    id: "9",
    title: "Muéstrame resoluciones sobre",
    description:
      "Muéstrame resoluciones sobre publicidad engañosa en el sector {sector_o_actividad_del_denunciado} de los últimos {período_en_años} años.",
    query:
      "Muéstrame resoluciones sobre publicidad engañosa en el sector {sector_o_actividad_del_denunciado} de los últimos {período_en_años} años.",
  },
  {
    id: "10",
    title: "Encuentra casos donde aplicó",
    description:
      "Encuentra casos donde aplicó el principio de idoneidad en servicios de {subarea} contra {denunciado}.",
    query: "Encuentra casos donde aplicó el principio de idoneidad en servicios de {subarea} contra {denunciado}.",
  },
  {
    id: "11",
    title: "Quiero ver casos donde {denunciante}",
    description:
      "Quiero ver casos donde {denunciante} presentó denuncias por {sumilla} contra empresas del sector {sector_o_actividad_del_denunciado}.",
    query:
      "Quiero ver casos donde {denunciante} presentó denuncias por {sumilla} contra empresas del sector {sector_o_actividad_del_denunciado}.",
  },
  {
    id: "12",
    title: "Busca casos similares al expediente",
    description: "Busca casos similares al expediente {numero_de_expediente} en término de sumilla y denunciado.",
    query: "Busca casos similares al expediente {numero_de_expediente} en término de sumilla y denunciado.",
  },
]
