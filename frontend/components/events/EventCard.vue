<template>
  <div
    class="relative w-full h-[390px] rounded-[16px] overflow-hidden group bg-white shadow-[0_4px_4px_rgba(0,0,0,0.04),0_4px_24px_rgba(0,0,0,0.08)] transition-shadow duration-300 hover:shadow-[0_8px_30px_rgba(0,0,0,0.12)]"
  >
    <img
      :src="imageSrc"
      :alt="title"
      class="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 rounded-[16px]"
    />

    <div
      class="absolute top-4 right-4 bg-white/60 backdrop-blur-md px-3.5 py-1.5 rounded-full S2-M text-[#454F5D] tracking-wide z-10"
    >
      {{ date }}
    </div>

    <div
      class="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0A2233] via-[#0A2233]/70 to-transparent flex flex-col justify-end items-center text-center z-10 pb-6 px-6"
    >
      <h3 class="text-white H3 sm:H2 mb-4 line-clamp-2 leading-snug">
        {{ title }}
      </h3>

      <button
        class="w-[85%] py-2.5 rounded-full B3 transition-all duration-300"
        :class="
          isFilled
            ? 'bg-primary-500 text-white hover:bg-[#258ab8] border border-[#2FA4D9]'
            : 'bg-transparent text-[#4FC3F7] border border-[#4FC3F7]/40 hover:bg-[#2FA4D9] hover:text-white hover:border-[#2FA4D9]'
        "
      >
        {{ buttonLabel }}
      </button>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{
  imageSrc: string
  title: string
  date: string
  buttonLabel: string
  isFilled?: boolean
}>()
</script>