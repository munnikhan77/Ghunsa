import { defineNuxtPlugin, useRuntimeConfig } from "#app";
import axios from "axios";

export default defineNuxtPlugin((nuxtApp) => {
  const config = useRuntimeConfig();


  const api = axios.create({
    baseURL: config.public.API_URL as string,
    headers: {
      "X-Requested-With": "XMLHttpRequest",
    },
  });

  nuxtApp.provide("api", api);
});
