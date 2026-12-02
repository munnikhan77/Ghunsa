// useToast.ts
import { ref } from 'vue'

export const toastStacks = ref({
  'top-left': [],
  'top-center': [],
  'top-right': [],
  'center-left': [],
  'center': [],
  'center-right': [],
  'bottom-left': [],
  'bottom-center': [],
  'bottom-right': [],
})

let nextId = 1

const defaultConfig = {
  type: 'default',
  position: 'top-right',
  duration: 3000,
  icon: null,
  customClass: '',
  caption: null,
}

const createToast = (message: string, options: any = {}) => {
  const config = { ...defaultConfig, ...options }
  const { type, position, duration, icon, customClass, caption } = config

  const id = nextId++

  const newToast = {
    id,
    message,
    caption,
    type,
    position,
    icon,
    customClass,
    duration,
    timeout: null,
    isPersistent: !duration || duration <= 0,
    count: 1,
  }

  const stack = toastStacks.value[position] || toastStacks.value['top-right']
  const existingToastIndex = stack.findIndex((t) => t.message === message && t.position === position && t.type === type && t.icon === icon && t.caption === caption && t.customClass === customClass && t.duration === duration)

  if (existingToastIndex !== -1) {
    const existing = stack[existingToastIndex]
    existing.count = (existing.count || 1) + 1

    if (!existing.isPersistent) {
      existing.duration = duration
      existing.caption = caption
      if (existing.timeout) clearTimeout(existing.timeout)
      startTimer(existing.id, position)
    }
    return existing.id
  }

  if (typeof position === 'string' && position.startsWith('top')) {
    stack.unshift(newToast)
  } else {
    stack.push(newToast)
  }

  if (!newToast.isPersistent) {
    startTimer(id, position)
  }

  return id
}

const startTimer = (id: number, position: string) => {
  const stack = toastStacks.value[position]
  const toast = stack.find((t) => t.id === id)
  if (!toast || toast.isPersistent) return

  if (toast.timeout) clearTimeout(toast.timeout)

  toast.timeout = setTimeout(() => {
    removeToast(id, position)
  }, toast.duration)
}

const pauseTimer = (id: number, position: string) => {
  const stack = toastStacks.value[position]
  const toast = stack.find((t) => t.id === id)
  if (toast && toast.timeout && !toast.isPersistent) {
    clearTimeout(toast.timeout)
    toast.timeout = null
    toast.pausedAt = Date.now()
  }
}

const resumeTimer = (id: number, position: string) => {
  const stack = toastStacks.value[position]
  const toast = stack.find((t) => t.id === id)
  if (toast && !toast.isPersistent && !toast.timeout) {
    const elapsed = toast.pausedAt ? Date.now() - toast.pausedAt : 0
    const remainingDuration = Math.max(100, toast.duration - elapsed)

    toast.timeout = setTimeout(() => {
      removeToast(toast.id, position)
    }, remainingDuration)

    delete toast.pausedAt
  }
}

const closeToast = (id: number, position: string) => {
  const stack = toastStacks.value[position]
  const index = stack.findIndex((t) => t.id === id)
  if (index !== -1) {
    const toast = stack[index]
    if (toast.timeout) clearTimeout(toast.timeout)
    stack.splice(index, 1)
  }
}

const removeToast = (id: number, position: string) => {
  const stack = toastStacks.value[position]
  const index = stack.findIndex((t) => t.id === id)
  if (index !== -1) {
    const toast = stack[index]
    if (toast.timeout) clearTimeout(toast.timeout)
    stack.splice(index, 1)
  }
}

export const Toast = {
  create: createToast,
  success: (message: string, options = {}) => createToast(message, { ...options, type: 'success' }),
  error: (message: string, options = {}) => createToast(message, { ...options, type: 'error' }),
  info: (message: string, options = {}) => createToast(message, { ...options, type: 'info' }),
  warn: (message: string, options = {}) => createToast(message, { ...options, type: 'warn' }),
  clear: (position?: string) => {
    if (position && toastStacks.value[position]) {
      toastStacks.value[position].forEach((t) => t.timeout && clearTimeout(t.timeout))
      toastStacks.value[position] = []
    } else {
      Object.keys(toastStacks.value).forEach(pos => {
        toastStacks.value[pos].forEach((t) => t.timeout && clearTimeout(t.timeout))
        toastStacks.value[pos] = []
      })
    }
  },
}

export const useToast = () => {
  return {
    toastStacks,
    createToast,
    pauseTimer,
    resumeTimer,
    closeToast,
    removeToast,
    Toast,
  }
}
