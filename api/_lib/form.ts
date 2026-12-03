export function fieldsFromBody(body: unknown, contentType = ''): Record<string, string> {
  if (contentType.toLowerCase().includes('multipart/form-data') && typeof body === 'string') {
    return parseMultipart(body, contentType)
  }
  if (body && typeof body === 'object' && !Array.isArray(body)) {
    const out: Record<string, string> = {}
    for (const [key, value] of Object.entries(body as Record<string, unknown>)) {
      if (typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean') {
        out[key] = String(value)
      }
    }
    return out
  }
  return {}
}

function parseMultipart(raw: string, contentType: string): Record<string, string> {
  const match = /boundary=(?:"([^"]+)"|([^;]+))/i.exec(contentType)
  const boundary = (match?.[1] || match?.[2] || '').trim()
  if (!boundary) return {}
  const out: Record<string, string> = {}
  for (const part of raw.split(`--${boundary}`)) {
    const name = /name="([^"]+)"/.exec(part)?.[1]
    if (!name) continue
    const filename = /filename="([^"]*)"/.exec(part)?.[1]
    const splitAt = part.indexOf('\r\n\r\n')
    if (splitAt < 0) continue
    if (filename) {
      if (filename) out[`${name}Filename`] = filename
      continue
    }
    let value = part.slice(splitAt + 4)
    value = value.replace(/\r\n--$/, '').replace(/\r\n$/, '')
    out[name] = Buffer.from(value, 'latin1').toString('utf8')
  }
  return out
}
