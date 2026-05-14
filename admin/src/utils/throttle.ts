export const throttle = <T extends (...args: any[]) => void>(fn: T, limit: number) => {
  let lastCall = 0

  return (...args: Parameters<T>) => {
    const now = Date.now()

    if (now - lastCall >= limit) {
      lastCall = now
      fn(...args)
    }
  }
}
