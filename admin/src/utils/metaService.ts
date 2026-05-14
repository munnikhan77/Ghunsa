export function saveMetaData(META_KEY: string, data: any) {
  localStorage.setItem(META_KEY, JSON.stringify(data))
}

export function getMetaDataFromStorage(META_KEY: string): any | null {
  const item = localStorage.getItem(META_KEY)
  if (!item) return null
  try {
    return JSON.parse(item)
  } catch (e) {
    console.log('Invalid metadata in storage', e)
    return null
  }
}
