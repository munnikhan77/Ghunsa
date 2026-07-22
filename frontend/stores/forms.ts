import { useNuxtApp } from "#app";
import { defineStore } from "pinia";
import { ref } from "vue";
import type { LoginResponse } from "~/interfaces/loginInterface";

export const useFormStore = defineStore("form", () => {
  const loading = ref(false);
  const demoForm = ref({ name: "", phone: "", email: "" });

  // const isPasswordModalVisible = ref(false);

  // const checkAdminAccess = (): boolean => {
  //   const access = localStorage.getItem("adminAccess");
  //   return access === "true";
  // };

  // const requireAdminAccess = (): Promise<boolean> => {
  //   return new Promise((resolve, reject) => {
  //     if (checkAdminAccess()) {
  //       resolve(true);
  //       return;
  //     }

  //     isPasswordModalVisible.value = true;

  //     const handlePasswordSuccess = () => {
  //       isPasswordModalVisible.value = false;
  //       window.removeEventListener("adminAccessGranted", handlePasswordSuccess);
  //       resolve(true);
  //     };

  //     const handlePasswordCancel = () => {
  //       isPasswordModalVisible.value = false;
  //       window.removeEventListener("adminAccessGranted", handlePasswordSuccess);
  //       window.removeEventListener(
  //         "adminAccessCancelled",
  //         handlePasswordCancel
  //       );
  //       reject(new Error("Access denied"));
  //     };

  //     window.addEventListener("adminAccessGranted", handlePasswordSuccess);
  //     window.addEventListener("adminAccessCancelled", handlePasswordCancel);
  //   });
  // };

  const submitContactForm = async (formData: {
    name: string;
    phone: string;
    email: string;
    message: string;
  }) => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.post("/site/inquiries", {
        full_name: formData.name,
        email: formData.email,
        phone_number: formData.phone,
        description: formData.message,
      });
      return response.data;
    } catch (err) {
      console.error("Contact form error:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  // const getContactForm = async (params?: Record<string, any>) => {
  //   const hasAccess = await requireAdminAccess();
  //   if (!hasAccess) return { data: [] };

  //   const { $api } = useNuxtApp();
  //   loading.value = true;
  //   try {
  //     const response = await $api.get("/central/auth/contact-form", { params });
  //     return response.data;
  //   } catch (err) {
  //     console.error("Get contact form error:", err);
  //     throw err;
  //   } finally {
  //     loading.value = false;
  //   }
  // };

  const submitScheduleVisit = async (formData: {
    name: string;
    phone: string;
    organization: string;
    district: string;
    municipality: string;
    date: string;
    description?: string;
  }) => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.post("/site/schedule-visits", {
        full_name: formData.name,
        phone_number: formData.phone,
        position: formData.organization,
        status: 1,
        district: formData.district,
        municipality: formData.municipality,
        visit_date: formData.date,
        description: formData.description || null,
      });
      return response.data;
    } catch (err) {
      console.error("Schedule visit error:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const submitRequestDemo = async (formData: {
    name: string;
    phone: string;
    email?: string;
  }) => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.post("/central/auth/request-demo", formData);
      return response.data;
    } catch (err) {
      console.error("Request demo error:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  // const getRequestDemo = async (params?: Record<string, any>) => {
  //   const hasAccess = await requireAdminAccess();
  //   if (!hasAccess) return { data: [] };

  //   const { $api } = useNuxtApp();
  //   loading.value = true;
  //   try {
  //     const response = await $api.get("/central/auth/request-demo", { params });
  //     return response.data;
  //   } catch (err) {
  //     console.error("Get request demo error:", err);
  //     throw err;
  //   } finally {
  //     loading.value = false;
  //   }
  // };

  const login = async function login(payload: {
    username: string;
    description?: string;
  }): Promise<LoginResponse | null> {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.get("/central/auth/get-tenant", {
        params: payload,
      });
      const users = response.data.data || [];

      if (users.length > 0) {
        return { data: users, count: users.length };
      } else {
        return null;
      }
    } catch (err) {
      console.error("Login error:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const deleteAccount = async (payload: {
    mobile_number: string;
    description: string;
    tenant_id: string;
  }) => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.post("/central/auth/delete-tenant", payload);
      return response.data;
    } catch (err) {
      console.error("Delete account error:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const verifyAndDeleteAccount = async (payload: {
    mobile_number: string;
    otp: string;
    tenant_id: string;
  }) => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.post("/central/auth/verify-delete", payload);
      return response.data;
    } catch (err) {
      console.error("Verify and delete account error:", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const generateOtp = async (formData: {
    name: string;
    phone: string;
    email?: string;
  }) => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.post("/central/auth/generate-otp", {
        mobile_number: formData.phone,
        name: formData.name,
        email: formData.email,
      });
      return response.data;
    } catch (err) {
      console.error("OTP generation failed", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  const verifyOtp = async (payload: { mobile_number: string; otp: string }) => {
    const { $api } = useNuxtApp();
    loading.value = true;
    try {
      const response = await $api.post("/central/auth/verify-otp", payload);
      return response.data;
    } catch (err) {
      console.error("OTP verification failed", err);
      throw err;
    } finally {
      loading.value = false;
    }
  };

  return {
    loading,
    submitContactForm,
    submitScheduleVisit,
    submitRequestDemo,
    // getRequestDemo,
    // getContactForm,
    login,
    deleteAccount,
    // isPasswordModalVisible,
    // checkAdminAccess,
    // requireAdminAccess,
    verifyAndDeleteAccount,
    generateOtp,
    verifyOtp,
    demoForm,
  };
});
