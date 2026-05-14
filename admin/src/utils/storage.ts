import CryptoJS from 'crypto-js'

const SECRET_KEY = process.env.VITE_LOCAL_STORAGE_ENCRYPTION_KEY

if (!SECRET_KEY) {
  throw new Error('VITE_LOCAL_STORAGE_ENCRYPTION_KEY is not defined in environment variables')
}

export function encryptData(data: any): string {
  const jsonData = JSON.stringify(data)
  return CryptoJS.AES.encrypt(jsonData, SECRET_KEY).toString()
}

export function decryptData(cipherText: string): any {
  const bytes = CryptoJS.AES.decrypt(cipherText, SECRET_KEY)
  const decrypted = bytes.toString(CryptoJS.enc.Utf8)
  return JSON.parse(decrypted)
}

export function setEncryptedLocalStorage(key: string, data: any): void {
  const encrypted = encryptData(data)
  localStorage.setItem(key, encrypted)
}

export function getDecryptedLocalStorage(key: string): any | null {
  const encrypted = localStorage.getItem(key)
  if (!encrypted) return null
  try {
    return decryptData(encrypted)
  } catch (e) {
    console.error('Decryption error:', e)
    return null
  }
}

export function removeLocalStorageKey(key: string): void {
  localStorage.removeItem(key)
}
