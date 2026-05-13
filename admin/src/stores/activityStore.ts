// src/stores/activity/activityStore.ts
import { defineStore } from 'pinia'
import { ref } from 'vue'

interface MediaItem {
  id: number | string
  url?: string
  name?: string
  type?: string
  // add more fields depending on what your API returns
}

export const useActivityStore = defineStore('activity', () => {
  // --- STATE ---
  const medias = ref<MediaItem[] | null>(null)

  // --- ACTIONS ---
  function setMedias(newMedias: MediaItem[] | null) {
    medias.value = newMedias
  }

  function addMedia(media: MediaItem) {
    if (!medias.value) {
      medias.value = []
    }
    medias.value.push(media)
  }

  function removeMedia(mediaId: number | string) {
    if (!medias.value) return
    medias.value = medias.value.filter((m) => m.id !== mediaId)
  }

  function clearMedias() {
    medias.value = null
  }

  return {
    medias,
    setMedias,
    addMedia,
    removeMedia,
    clearMedias,
  }
})
