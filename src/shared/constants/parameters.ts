export const PARAMETER_OPTIONS: Record<string, string[]> = {
  numero_de_expediente: ['0123-2023/SPC-INDECOPI', '0456-2023/SPC-INDECOPI', '1245-2023/SPC-INDECOPI'],
  sector_o_actividad_del_denunciado: ['Financiero', 'Telecomunicaciones', 'Comercio', 'Energía'],
  area: ['Protección al Consumidor', 'Competencia', 'Defensa de la Competencia'],
  denunciado: ['Banco de Crédito del Perú', 'Telefónica', 'Mayorsa S.A.', 'Claro Perú'],
  sumilla: ['Protección al Consumidor', 'Competencia Desleal', 'Fraude'],
  período_en_años: ['1', '2', '3', '5'],
  tipo_de_procedimiento: ['Ordinario', 'Sumariísimo', 'Especial'],
  subarea: ['Servicios bancarios', 'Telecomunicaciones', 'Inocuidad de alimentos'],
  denunciante: ['Juan Carlos Pérez López', 'María Fernanda Rojas', 'ASPEC'],
} as const

export type ParameterKey = keyof typeof PARAMETER_OPTIONS
