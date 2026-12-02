import type { DirectiveBinding, ObjectDirective } from 'vue'

const longpress: ObjectDirective = {
  mounted(el: HTMLElement, binding: DirectiveBinding<() => void>) {
    let pressTimer: number | null = null

    const start = (e: MouseEvent | TouchEvent) => {
      
      if (e instanceof MouseEvent && e.button !== 0) return

      if (pressTimer === null) {
        pressTimer = window.setTimeout(() => {
          binding.value()
        }, 800)
      }
    }

    const cancel = () => {
      if (pressTimer !== null) {
        clearTimeout(pressTimer)
        pressTimer = null
      }
    }

    el.addEventListener('mousedown', start)
    el.addEventListener('touchstart', start)
    el.addEventListener('mouseup', cancel)
    el.addEventListener('mouseleave', cancel)
    el.addEventListener('touchend', cancel)
    el.addEventListener('touchcancel', cancel)
  },
}

export default longpress
