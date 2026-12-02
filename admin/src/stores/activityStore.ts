import { defineStore } from 'pinia'
import { ref } from 'vue'

interface MediaItem {
  id: number | string
  url?: string
  name?: string
  type?: string
}

export const useActivityStore = defineStore('activity', () => {
  const medias = ref<MediaItem[] | null>(null)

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
