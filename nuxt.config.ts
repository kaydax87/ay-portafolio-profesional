import tailwindcss from "@tailwindcss/vite"

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  buildDir: ".nuxt",
  ssr: true,
  devtools: { enabled: true },
  srcDir: "app",
  app: {
    head: {
      htmlAttrs: { lang: "es" },
      charset: "utf-8",
      viewport: "width=device-width, initial-scale=1",
      title: "Ingeniería de software | Portafolio profesional",
      meta: [
        { name: "description", content: "Portafolio profesional de un ingeniero de software especializado en sistemas transaccionales, automatización, integraciones e inteligencia artificial aplicada." },
        { name: "author", content: "Portafolio profesional" },
        { name: "theme-color", content: "#07131f" },
        { property: "og:title", content: "Ingeniería de software | Portafolio profesional" },
        { property: "og:description", content: "Sistemas transaccionales, automatización, integraciones e IA aplicada." },
        { property: "og:type", content: "website" },
      ],
      link: [
        { rel: "preconnect", href: "https://fonts.googleapis.com" },
        { rel: "preconnect", href: "https://fonts.gstatic.com", crossorigin: "" },
        { rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Manrope:wght@400;500;600;700;800;900&display=swap" },
      ],
    },
  },
  css: ["~/assets/css/principal.css"],
  vite: { plugins: [tailwindcss()] },
  modules: ["@nuxt/icon"],
  icon: {
    serverBundle: { collections: ["ph", "simple-icons"] },
  },
})
