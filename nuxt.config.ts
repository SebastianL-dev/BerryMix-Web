export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  devtools: { enabled: true },
  modules: ["@nuxtjs/tailwindcss", "@nuxt/icon"],
  css: ["~/assets/styles/global.css"],
  app: {
    head: {
      title: "BerryMix",
      link: [{ rel: "icon", type: "image/svg+xml", href: "/favicon.svg" }],
    },
    // TODO: Set favicon, descriptions and other fallback meta data.
  },
});
