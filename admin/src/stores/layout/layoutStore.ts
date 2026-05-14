import { ref } from 'vue'
import { defineStore } from 'pinia'

export const useLayoutStore = defineStore('layout', () => {
  const sideBarState = ref(true)
  const minMode = ref(true)

  return {
    sideBarState,
    minMode,
  }
})
