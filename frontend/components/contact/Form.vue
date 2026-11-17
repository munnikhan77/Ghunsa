<template>
  <div>
    <h2 class="text-2xl font-bold text-black tracking-wide mb-6 z-10 relative">
      {{ copy.formHeadingLead }} <span class="text-primary">{{ copy.formHeadingAccent }}</span>
    </h2>

    <form class="flex flex-col gap-4" @submit.prevent="submitForm">
      <div class="text-[16px] text-[#5C6A7C] bg-transparent">
        <label for="name">{{ copy.nameLabel }}</label>
        <input
          v-model="form.name"
          type="text"
          :placeholder="copy.namePlaceholder"
          class="w-full h-[58px] rounded-full border border-[#DEEAFB] px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2 bg-transparent"
        />
      </div>

      <div class="text-[16px] text-[#5C6A7C]">
        <label for="phone">{{ copy.phoneFieldLabel }}</label>
        <input
          v-model="form.phone"
          type="tel"
          :placeholder="copy.phonePlaceholder"
          class="w-full h-[58px] rounded-full border border-[#DEEAFB] px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2"
        />
      </div>

      <div class="text-[16px] text-[#5C6A7C]">
        <label for="email">{{ copy.emailFieldLabel }}</label>
        <input
          v-model="form.email"
          type="email"
          :placeholder="copy.emailPlaceholder"
          class="w-full h-[58px] rounded-full border border-[#DEEAFB] px-5 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2"
        />
      </div>

      <div class="text-[16px] text-[#5C6A7C]">
        <label for="message">{{ copy.messageLabel }}</label>
        <textarea
          v-model="form.message"
          :placeholder="copy.messagePlaceholder"
          class="w-full h-[129px] rounded-[20px] border border-[#DEEAFB] px-5 py-3 resize-none focus:outline-none focus:ring-2 focus:ring-blue-500 mt-2"
        />
      </div>

      <UiButton
        type="submit"
        :loading="loading"
        :label="copy.submit"
        to=""
        class="bg-[#2374E1] text-white rounded-full w-full mx-auto items-center justify-center cursor-pointer"
      />
    </form>
  </div>
</template>

<script lang="ts" setup>
import { useFormStore } from "#imports";
import { useCustomToast } from "@/composables/useCustomToast";
import { computed, ref } from "vue";
import { useContactContentStore } from "~/stores/contactContent";

const contactContentStore = useContactContentStore();
const copy = computed(() => contactContentStore.content);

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
    Toast.error(copy.value.errorRequiredAll, {
      position: "top-right",
      autoClose: 5000,
    });
    return;
  }

  loading.value = true;
  try {
    await formStore.submitContactForm(form.value);

    Toast.success(copy.value.success, {
      position: "top-right",
      autoClose: 5000,
    });

    // reset form
    form.value = { name: "", phone: "", email: "", message: "" };
  } catch (err) {
    console.error(err);
    Toast.error(copy.value.errorSend, {
      position: "top-right",
      autoClose: 5000,
    });
  } finally {
    loading.value = false;
  }
};
</script>
