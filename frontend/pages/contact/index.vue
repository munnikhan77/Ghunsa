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

const page = {
  title: 'Get in touch',
  subtitle: 'A Long description will be written here',
}

const map = {
  embedUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3532.4560520499945!2d85.32008437622655!3d27.703202125672924!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19a64b5f13e1%3A0x28b2d0eacda46b98!2sPutalisadak%2C%20Kathmandu%2044600!5e0!3m2!1sen!2snp!4v1780486830479!5m2!1sen!2snp'
}

import location from 'assets/svgs/location.png'
import email from 'assets/svgs/email.png'
import call from 'assets/svgs/phone.png'

const contactDetails = [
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


const formFields = [
  { name: 'fullName',  label: 'Full Name',     type: 'text',     placeholder: 'eg. John Doe' },
  { name: 'email',     label: 'Email Address', type: 'email',    placeholder: 'eg. someone@email.com' },
  { name: 'phone',     label: 'Phone Number',  type: 'tel',      placeholder: '98XXXXXXXX' },
  { name: 'message',   label: 'Message',       type: 'textarea', placeholder: 'Tell us about your inquiry', rows: 4 },
]

</script>