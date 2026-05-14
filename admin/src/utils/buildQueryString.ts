export const buildQueryString = (url: string, params: Record<string, any> = {}) => {
  const queryParams = new URLSearchParams()

  Object.entries(params).forEach(([key, value]) => {
    if (value === undefined || value === null) return

    const isPrimitive =
      typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean'

    if (isPrimitive) {
      queryParams.set(key, value.toString())
    } else {
      try {
        queryParams.set(key, JSON.stringify(value))
      } catch (e) {
        console.warn(`Failed to serialize query param "${key}"`, e)
      }
    }
  })

  const queryString = queryParams.toString()

  if (!queryString) {
    return url
  }

  return `${url}?${queryString}`
}
