import type { DirectiveBinding, ObjectDirective } from 'vue'

const rightclick: ObjectDirective = {
  mounted(el: HTMLElement, binding: DirectiveBinding<(e: MouseEvent) => void>) {
    if (typeof binding.value !== 'function') {
      console.warn('v-rightclick directive expects a function as the value')
      return
    }

    const handler = (e: MouseEvent) => {
      e.preventDefault() // Prevent the native context menu
      binding.value(e)
    }

    el.addEventListener('contextmenu', handler)

    // Save handler for later removal
    ;(el as any).__rightclickHandler = handler
  },

  unmounted(el: HTMLElement) {
    const handler = (el as any).__rightclickHandler
    if (handler) {
      el.removeEventListener('contextmenu', handler)
    }
  },
}

export default rightclick
