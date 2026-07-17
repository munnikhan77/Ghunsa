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
            :src="map.embedUrl"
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
import { computed, onMounted } from 'vue'
import ContactForm from '~/components/contact/Form.vue'
import { useWebsiteInfoStore } from '~/stores/websiteinfo'

import location from 'assets/svgs/location.png'
import email from 'assets/svgs/email.png'
import call from 'assets/svgs/phone.png'

const page = {
  title: 'Get in touch',
  subtitle: 'Let us know how we can help you today.',
}

const map = {
  embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.4560520499945!2d85.32008437622655!3d27.703202125672924!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19a64b5f13e1%3A0x28b2d0eacda46b98!2sPutalisadak%2C%20Kathmandu%2044600!5e0!3m2!1sen!2snp!4v1780486830479!5m2!1sen!2snp'
}

const defaultContactDetails = [
  {
    label: 'Location',
    value: 'Putalisadak, Kathmandu',
    icon: location,
  },
  {
    label: 'Email Address',
    value: 'foundationghunsa@gmail.com ',
    icon: email,
  },
  {
    label: 'Phone number',
    value: '980-2333483',
    icon: call,
  },
]

const websiteInfoStore = useWebsiteInfoStore()

const contactDetails = computed(() => {
  const data = websiteInfoStore.contactInfo as any
  if (!data || Object.keys(data).length === 0) return defaultContactDetails

  const items = []
  if (data.address) {
    items.push({ label: 'Location', value: data.address, icon: location })
  }
  if (data.email) {
    items.push({ label: 'Email Address', value: data.email, icon: email })
  }
  if (data.contact_numbers?.length) {
    items.push({ label: 'Phone number', value: data.contact_numbers.join(', '), icon: call })
  }

  return items.length ? items : defaultContactDetails
})

onMounted(async () => {
  try {
    await websiteInfoStore.getContactInfo()
  } catch (err) {
    console.error('Failed to load contact info:', err)
  }
})
</script>