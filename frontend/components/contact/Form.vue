<template>
  <div>
    <h2 class="text-2xl font-bold text-black tracking-wide mb-6 z-10 relative">
      Get In <span class="text-primary">Touch</span>
    </h2>

    <form class="flex flex-col gap-4" @submit.prevent="submitForm">
      <div class="text-[16px] text-[#5C6A7C] bg-transparent">
        <label for="name">Full Name</label>
        <input
          v-model="form.name"
          type="text"
          placeholder="Enter your full name"
          class="w-full h-[58px] rounded-full border border-[#DEEAFB] px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2 bg-transparent"
        />
      </div>

      <div class="text-[16px] text-[#5C6A7C]">
        <label for="phone">Phone Number</label>
        <input
          v-model="form.phone"
          type="tel"
          placeholder="Enter your phone number"
          class="w-full h-[58px] rounded-full border border-[#DEEAFB] px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2"
        />
      </div>

      <div class="text-[16px] text-[#5C6A7C]">
        <label for="email">Email Address</label>
        <input
          v-model="form.email"
          type="email"
          placeholder="Enter your email address"
          class="w-full h-[58px] rounded-full border border-[#DEEAFB] px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2"
        />
      </div>

      <div class="text-[16px] text-[#5C6A7C]">
        <label for="message">How can we help?</label>
        <textarea
          v-model="form.message"
          placeholder="How can we help?"
          class="w-full h-[129px] rounded-[20px] border border-[#DEEAFB] px-5 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2"
        />
      </div>

      <UiButton
        type="submit"
        :loading="loading"
        label="Submit"
        to=""
        class="bg-[#2374E1] text-white rounded-full w-full mx-auto items-center justify-center cursor-pointer"
      />
    </form>
  </div>
</template>

<script lang="ts" setup>
import { useFormStore } from "#imports";
import { useCustomToast } from "@/composables/useCustomToast";
import { ref } from "vue";

interface ContactForm {
  name: string;
  phone: string;
  email: string;
  message: string;
}

const { Toast } = useCustomToast();
const formStore = useFormStore();
const loading = ref<boolean>(false);

const form = ref<ContactForm>({
  name: "",
  phone: "",
  email: "",
  message: "",
});

// store error messages
const errors = ref<{ [key in keyof ContactForm]?: string }>({});

// manual validation rules
const validateForm = (): boolean => {
  errors.value = {};

  if (!form.value.name.trim()) {
    errors.value.name = "Full name is required.";
  }

  if (!form.value.phone.trim()) {
    errors.value.phone = "Phone number is required.";
  } else if (!/^\d{7,15}$/.test(form.value.phone)) {
    errors.value.phone = "Enter a valid phone number (7-15 digits).";
  }

  if (!form.value.email.trim()) {
    errors.value.email = "Email is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.value.email)) {
    errors.value.email = "Enter a valid email address.";
  }

  if (!form.value.message.trim()) {
    errors.value.message = "Message cannot be empty.";
  }

  return Object.keys(errors.value).length === 0;
};

const submitForm = async (): Promise<void> => {
  if (!validateForm()) {
    Toast.error("Please fill all the fields before submitting.", {
      position: "top-right",
      autoClose: 5000,
    });
    return;
  }

  loading.value = true;
  try {
    await formStore.submitContactForm(form.value);

    Toast.success("Message sent successfully. We will reach out soon!", {
      position: "top-right",
      autoClose: 5000,
    });

    // reset form
    form.value = { name: "", phone: "", email: "", message: "" };
  } catch (err) {
    console.error(err);
    Toast.error("Failed to send message. Please try again.", {
      position: "top-right",
      autoClose: 5000,
    });
  } finally {
    loading.value = false;
  }
};
</script>
