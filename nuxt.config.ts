export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@nuxtjs/tailwindcss"],
  css: ["~/assets/styles/global.css"],
  app: {
    head: {
      title: "BerryMix",
    },
    // TODO: Set favicon, descriptions and other fallback meta data.
  },
});
