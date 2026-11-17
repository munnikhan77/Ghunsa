<template>
  <NuxtLink
    :to="`/gallery/${slug}`"
    class="group relative block w-full overflow-hidden rounded-2xl bg-gray-100 cursor-pointer"
    :style="{ aspectRatio: String(aspect) }"
  >
    <img
      v-if="coverSrc"
      :src="coverSrc"
      :alt="title"
      loading="lazy"
      class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
    />
    <div
      v-else
      class="h-full w-full bg-gradient-to-br from-[#E6F4FB] to-[#F3F2FA] flex items-center justify-center"
    >
      <svg class="w-10 h-10 text-[#2FA4D9]/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M3 16l5-5 4 4 3-3 6 6M5 5h14a2 2 0 012 2v12a2 2 0 01-2 2H5a2 2 0 01-2-2V7a2 2 0 012-2z" />
      </svg>
    </div>

    <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

    <p class="absolute bottom-5 left-5 right-5 text-[16px] font-bold text-white leading-snug">
      {{ title }}
    </p>
  </NuxtLink>
</template>

<script setup lang="ts">
defineProps<{
  slug: string
  title: string
  coverSrc?: string | null
  aspect: number
}>()
</script>
