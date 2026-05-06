<template>
  <div class="web-container mx-auto px-4 sm:px-6 lg:px-[120px] py-12 lg:py-20 mb-10">
    <!-- Header Section -->
    <div class="text-center mb-12 sm:mb-16">
      <h1 class="text-3xl sm:text-4xl lg:text-5xl font-bold text-black mb-3">{{ page.title }}</h1>
      <p class="text-gray-500 text-sm sm:text-base">{{ page.subtitle }}</p>
    </div>

    <div class="grid grid-cols-1 lg:grid-cols-[1.1fr_0.9fr] gap-10 lg:gap-10">

      <!-- Left Column: Map and Contact Details -->
      <div class="flex flex-col gap-8 sm:gap-10">

        <div class="w-full h-[300px] sm:h-[400px] lg:h-[450px] rounded-[32px] overflow-hidden shadow-sm bg-gray-100">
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
        <div class="flex flex-col sm:flex-row justify-between gap-8 sm:gap-4 px-2">
          <div
            v-for="item in contactDetails"
            :key="item.label"
            class="flex flex-col gap-3 sm:w-1/3"
          >
            <div class="w-10 h-10 rounded-full bg-[#BA3572] flex items-center justify-center">
              <div
                class="w-4 h-4 bg-white"
                :style="`mask-image: url('${item.icon}'); mask-size: contain; mask-repeat: no-repeat; mask-position: center; -webkit-mask-image: url('${item.icon}');`"
              />
            </div>
            <div>
              <h3 class="text-gray-900 font-semibold text-[15px]">{{ item.label }}</h3>
              <p class="text-gray-500 text-sm mt-0.5">{{ item.value }}</p>
            </div>
          </div>
        </div>

      </div>

      <!-- Right Column: Contact Form -->
      <!-- <div class="bg-[#F5F7FA] rounded-[32px] p-6 sm:p-10 h-fit">
        <h2 class="text-2xl font-bold text-black tracking-wide">{{ form.heading }}</h2>
        <div class="w-12 h-0.5 bg-[#BA3572] mt-3 mb-8" />

        <form @submit.prevent class="flex flex-col gap-5">

          <div
            v-for="field in form.fields"
            :key="field.name"
            class="flex flex-col gap-2"
          >
            <label class="text-[13px] font-semibold text-gray-700">{{ field.label }}</label>

            <textarea
              v-if="field.type === 'textarea'"
              v-model="formData[field.name]"
              :placeholder="field.placeholder"
              :rows="field.rows"
              class="w-full bg-white border-none rounded-[20px] px-5 py-4 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#2FA4D9] transition-all shadow-sm resize-none"
            />
            <input
              v-else
              v-model="formData[field.name]"
              :type="field.type"
              :placeholder="field.placeholder"
              class="w-full bg-white border-none rounded-full px-5 py-3 text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-[#2FA4D9] transition-all shadow-sm"
            />
          </div>

          <button
            type="submit"
            class="w-full bg-[#2FA4D9] hover:bg-[#258ab8] text-white font-semibold rounded-full py-3.5 mt-3 transition-all shadow-sm hover:shadow-md"
          >
            {{ form.submitLabel }}
          </button>

        </form>
      </div> -->

      <ContactForm
    heading="Send A Message"
    submitLabel="Send Message"
    :fields="formFields"
    @submit="onFormSubmit"
  />
    </div>
  </div>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import ContactForm from './contactForm.vue'

// ── Page header ─────────────────────────────────────────────────────────────
const page = {
  title: 'Get in touch',
  subtitle: 'A Long description will be written here',
}

// ── Google Maps embed ────────────────────────────────────────────────────────
const map = {
  embedUrl:
    'https://maps.google.com/maps?q=Ghunsa,Taplejung,Nepal&t=k&z=13&ie=UTF8&iwloc=&output=embed',
}

// ── Contact detail cards ─────────────────────────────────────────────────────
const contactDetails = [
  {
    label: 'Location',
    value: 'Kathmandu, Nepal',
    icon: '/assets/svgs/contactUs/location.svg',
  },
  {
    label: 'Email Address',
    value: 'abcxyz@gmail.com',
    icon: '/assets/svgs/contactUs/message.svg',
  },
  {
    label: 'Phone number',
    value: '+977-XXXXXXXXXX',
    icon: '/assets/svgs/contactUs/call.svg',
  },
]

// ── Contact form config ──────────────────────────────────────────────────────
const formFields = [
  { name: 'fullName',  label: 'Full Name',     type: 'text',     placeholder: 'eg. John Doe' },
  { name: 'email',     label: 'Email Address', type: 'email',    placeholder: 'eg. someone@email.com' },
  { name: 'phone',     label: 'Phone Number',  type: 'tel',      placeholder: '98XXXXXXXX' },
  { name: 'message',   label: 'Message',       type: 'textarea', placeholder: 'Tell us about your inquiry', rows: 4 },
]

</script>