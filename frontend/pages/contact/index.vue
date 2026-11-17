<template>
  <div class="web-container mx-auto px-4 sm:px-6 lg:px-[120px] py-12 lg:py-20 mb-10">
    <!-- Header Section -->
    <div class="text-center mb-12 sm:mb-16">
      <h1 class="D2 text-natural-900 mb-3">{{ page.title }}</h1>
      <p class="P1 text-neutral-500">{{ page.subtitle }}</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-10">

      <!-- Left Column: Map and Contact Details -->
      <div class="flex flex-col gap-8 sm:gap-10">

        <div class="w-full h-[300px] sm:h-[400px] lg:h-[492px] rounded-[32px] overflow-hidden shadow-sm bg-gray-100">
          <iframe
            v-if="mapSrc"
            :src="mapSrc"
            width="100%"
            height="100%"
            style="border:0;"
            allowfullscreen="false"
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
          />
        </div>

        <!-- Contact Details Row -->
        <div class="flex flex-col sm:flex-row justify-between gap-8 sm:gap-4 px-2 ">
          <div  
            v-for="item in contactDetails"
            :key="item.label"
           class="flex flex-col gap-3 sm:w-1/3 py-4 px-2 rounded-2xl shadow-[0_6px_10px_-6px_rgba(0,0,0,0.10)]"
          >
             <img :src="item.icon" :alt="item.label" class="w-10 h-10  object-contain" />
            <div>
              <h3 class="text-gray-900 font-semibold text-[15px]">{{ item.label }}</h3>
              <p class="text-gray-500 text-sm mt-0.5">{{ item.value }}</p>
            </div>
          </div>
        </div>

      </div>

      <!-- Right Column: Contact Form -->
      <ContactForm />
    </div>
  </div>
</template>

<script setup lang="ts">
import { usePageSeo } from "~/composables/useLocalizedSeo";
import { computed } from 'vue'
import ContactForm from '~/components/contact/Form.vue'
import { useGeneralSettings } from '~/composables/useGeneralSettings'
import { useContactContentStore } from '~/stores/contactContent'

import location from 'assets/svgs/location.png'
import email from 'assets/svgs/email.png'
import call from 'assets/svgs/phone.png'

const contactContentStore = useContactContentStore()
const copy = computed(() => contactContentStore.content)

const page = computed(() => ({
  title: copy.value.title,
  subtitle: copy.value.subtitle,
}))

// const map = {
//   embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.4560520499945!2d85.32008437622655!3d27.703202125672924!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19a64b5f13e1%3A0x28b2d0eacda46b98!2sPutalisadak%2C%20Kathmandu%2044600!5e0!3m2!1sen!2snp!4v1780486830479!5m2!1sen!2snp'
// }

const defaultContactDetails = computed(() => [
  {
    label: copy.value.locationLabel,
    value: 'Putalisadak, Kathmandu',
    icon: location,
  },
  {
    label: copy.value.emailLabel,
    value: 'foundationghunsa@gmail.com ',
    icon: email,
  },
  {
    label: copy.value.phoneLabel,
    value: '980-2333483',
    icon: call,
  },
])

const { address, email: generalEmail, phone , map} = useGeneralSettings()

const mapSrc = computed(() => {
  if (!map.value) return ''

  const url = /^https?:\/\//i.test(map.value) ? map.value : `https://${map.value}`

  if (url.includes('/maps/embed') || /[?&]output=embed(&|$)/.test(url)) {
    return url
  }

  try {
    const parsed = new URL(url)
    const placeMatch = parsed.pathname.match(/\/maps\/place\/([^/]+)/)
    const coordMatch = parsed.pathname.match(/@(-?\d+\.\d+),(-?\d+\.\d+),(\d+(?:\.\d+)?)z/)

    if (placeMatch || coordMatch) {
      const params = new URLSearchParams()
      if (placeMatch) params.set('q', decodeURIComponent(placeMatch[1].replace(/\+/g, ' ')))
      if (coordMatch) {
        params.set('ll', `${coordMatch[1]},${coordMatch[2]}`)
        params.set('z', String(Math.round(Number(coordMatch[3]))))
      }
      params.set('output', 'embed')
      return `https://www.google.com/maps?${params.toString()}`
    }
  } catch {
  }

  return `${url}${url.includes('?') ? '&' : '?'}output=embed`
})

const contactDetails = computed(() => {
  const items = []
  if (address.value) {
    items.push({ label: copy.value.locationLabel, value: address.value, icon: location })
  }
  if (generalEmail.value) {
    items.push({ label: copy.value.emailLabel, value: generalEmail.value, icon: email })
  }
  if (phone.value) {
    items.push({ label: copy.value.phoneLabel, value: phone.value, icon: call })
  }

  return items.length ? items : defaultContactDetails.value
})

// Share/SEO tags in the reading language: the title and description come from
// content/<lang>/seo.ts, so a link shared off the Nepali site previews in
// Nepali and off the English site in English.
usePageSeo("contact");
</script>