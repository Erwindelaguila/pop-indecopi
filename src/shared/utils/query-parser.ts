export interface QueryPart {
  type: 'text' | 'param'
  value: string
}

export interface Parameter {
  param: string
  fullText: string
  index: number
}

export function extractParameters(text: string): Parameter[] {
  const regex = /\{([^}]+)\}/g
  const matches = Array.from(text.matchAll(regex))
  
  return matches.map((match) => ({
    param: match[1],
    fullText: match[0],
    index: match.index!,
  }))
}

export function parseQueryParts(text: string): QueryPart[] {
  const parts: QueryPart[] = []
  let lastIndex = 0
  const regex = /\{([^}]+)\}/g
  let match: RegExpExecArray | null

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push({ 
        type: 'text', 
        value: text.substring(lastIndex, match.index) 
      })
    }
    
    parts.push({ 
      type: 'param', 
      value: match[1] 
    })
    
    lastIndex = match.index + match[0].length
  }

  if (lastIndex < text.length) {
    parts.push({ 
      type: 'text', 
      value: text.substring(lastIndex) 
    })
  }

  return parts.length > 0 ? parts : [{ type: 'text', value: text }]
}

export function replaceParameter(
  query: string, 
  paramName: string, 
  newValue: string
): string {
  const regex = new RegExp(`\\{${paramName}\\}`, 'g')
  return query.replace(regex, newValue)
}

export function hasParameters(query: string): boolean {
  return /\{[^}]+\}/.test(query)
}

export function getUniqueParameters(query: string): string[] {
  const params = extractParameters(query)
  return Array.from(new Set(params.map(p => p.param)))
}
