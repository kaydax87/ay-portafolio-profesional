import tailwindcss from "@tailwindcss/vite"

export default defineNuxtConfig({
  compatibilityDate: "2025-07-15",
  buildDir: ".nuxt",
  ssr: true,
  runtimeConfig: {
    // Private values: available only in Nitro/server routes, never in the browser bundle.
    n8nChatWebhookUrl: process.env.NUXT_N8N_CHAT_WEBHOOK_URL || "https://n8n-app.transformaia.com/webhook/020cab6d-c1b5-4573-ac16-07ae1e5e3453/chat",
    n8nChatBasicUser: process.env.NUXT_N8N_CHAT_BASIC_USER || "",
    n8nChatBasicPassword: process.env.NUXT_N8N_CHAT_BASIC_PASSWORD || "",
    // Used only if the n8n trigger is a regular Webhook with Header Auth.
    n8nChatToken: process.env.NUXT_N8N_CHAT_TOKEN || "",
  },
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
        { name: "theme-color", content: "#f7fbff" },
        { property: "og:title", content: "Ingeniería de software | Portafolio profesional" },
        { property: "og:description", content: "Sistemas transaccionales, automatización, integraciones e IA aplicada." },
        { property: "og:type", content: "website" },
      ],
      link: [
        { rel: "icon", type: "image/png", href: "/favicon.png?v=2" },
        { rel: "shortcut icon", href: "/favicon.ico?v=2" },
        { rel: "apple-touch-icon", href: "/favicon.png?v=2" },
      ],
    },
  },
  css: ["~/assets/css/principal.css"],
  vite: { plugins: [tailwindcss()] },
  modules: ["@nuxt/icon"],
  icon: {
    provider: "none",
    serverBundle: false,
    clientBundle: {
      scan: true,
    },
  },
})
