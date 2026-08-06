<script setup lang="ts">
const route = useRoute()
const menuOpen = ref(false)
const isScrolled = ref(false)
const isDark = ref(false)
const themeStorageKey = "portfolio-theme-v2"
const chatApiUrl = "/api/professional-chat"
const whatsappContactUrl = "https://wa.me/593958888872?text=Hola%20Alex%2C%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20conversar%20contigo."

type ChatMessage = { role: "user" | "assistant"; text: string }

const showChatbot = computed(() => route.path === "/")
const chatOpen = ref(false)
const chatDraft = ref("")
const chatSending = ref(false)
const chatSessionId = ref("")
const chatMessagesEl = ref<HTMLElement | null>(null)
const chatInputEl = ref<HTMLInputElement | null>(null)
const chatMessages = ref<ChatMessage[]>([
  {
    role: "assistant",
    text: "Hola, soy Alex. Pregúntame por mi experiencia, proyectos, tecnologías o especialidades.",
  },
])

const navItems = [
  { label: "Ruta", href: "#ruta" },
  { label: "Tecnologías", href: "#tecnologias" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Contacto", href: "#contacto" },
]

const updateScroll = () => {
  isScrolled.value = window.scrollY > 24
}

const applyTheme = () => {
  document.documentElement.dataset.theme = isDark.value ? "dark" : "light"
  document.documentElement.style.colorScheme = isDark.value ? "dark" : "light"
}

const toggleTheme = () => {
  isDark.value = !isDark.value
  applyTheme()
  localStorage.setItem(themeStorageKey, isDark.value ? "dark" : "light")
}

const ensureChatSession = () => {
  const stored = localStorage.getItem("ay-chat-session")
  if (stored) {
    chatSessionId.value = stored
    return
  }
  const generated = `ay-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`
  chatSessionId.value = generated
  localStorage.setItem("ay-chat-session", generated)
}

const extractChatText = (payload: unknown): string => {
  if (typeof payload === "string") return payload.trim()
  if (Array.isArray(payload)) {
    return payload.map(extractChatText).find(Boolean) || ""
  }
  if (!payload || typeof payload !== "object") return ""
  const record = payload as Record<string, unknown>
  for (const key of ["output", "text", "response", "answer", "message", "data", "result"]) {
    const value = extractChatText(record[key])
    if (value) return value
  }
  return ""
}

const scrollChatToBottom = (behavior: ScrollBehavior = "smooth") => {
  nextTick(() => {
    const element = chatMessagesEl.value
    if (!element) return
    element.scrollTo({ top: element.scrollHeight, behavior })
  })
}

const focusChatInput = () => {
  nextTick(() => {
    chatInputEl.value?.focus({ preventScroll: true })
  })
}

const sendChatMessage = async () => {
  const question = chatDraft.value.trim()
  if (!question || chatSending.value) return
  if (!chatSessionId.value) ensureChatSession()

  chatMessages.value.push({ role: "user", text: question })
  chatDraft.value = ""
  chatSending.value = true
  scrollChatToBottom("auto")

  try {
    const payload = await $fetch(chatApiUrl, {
      method: "POST",
      body: {
        action: "sendMessage",
        sessionId: chatSessionId.value,
        chatInput: question,
      },
    })
    const answer = extractChatText(payload)
    chatMessages.value.push({
      role: "assistant",
      text: answer || "No pude encontrar una respuesta en este momento. Puedes escribirme por correo para continuar.",
    })
  } catch {
    chatMessages.value.push({
      role: "assistant",
      text: "Ahora no puedo responder. Inténtalo nuevamente en unos minutos o escríbeme por correo.",
    })
  } finally {
    chatSending.value = false
    scrollChatToBottom()
    focusChatInput()
  }
}

onMounted(() => {
  localStorage.removeItem("portfolio-theme")
  isDark.value = localStorage.getItem(themeStorageKey) === "dark"
  ensureChatSession()
  applyTheme()
  updateScroll()
  window.addEventListener("scroll", updateScroll, { passive: true })
})

onBeforeUnmount(() => {
  window.removeEventListener("scroll", updateScroll)
})

watch(() => route.hash, () => {
  menuOpen.value = false
})

watch(chatOpen, (isOpen) => {
  if (isOpen) {
    scrollChatToBottom("auto")
    focusChatInput()
  }
})

watch(chatMessages, () => {
  scrollChatToBottom()
}, { deep: true, flush: "post" })
</script>

<template>
  <div class="site-shell">
    <header class="site-header" :class="{ 'is-scrolled': isScrolled }">
      <nav class="nav-wrap" aria-label="Navegación principal">
        <NuxtLink to="/#inicio" class="brand-mark" aria-label="Ir al inicio del portafolio">
          <span class="brand-symbol">
            <img src="/images/avatar-profesional.png" alt="" aria-hidden="true" />
          </span>
          <span class="brand-copy">
            <strong>INGENIERÍA</strong>
            <span>DE SOFTWARE</span>
          </span>
        </NuxtLink>

        <div class="desktop-nav">
          <a v-for="item in navItems" :key="item.href" :href="`/${item.href}`">{{ item.label }}</a>
        </div>

        <div class="nav-actions">
          <button
            class="theme-toggle"
            type="button"
            :aria-pressed="isDark"
            :aria-label="isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'"
            :title="isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'"
            @click="toggleTheme"
          >
            <Transition name="theme-icon" mode="out-in">
              <Icon :key="isDark ? 'sun' : 'moon'" :name="isDark ? 'ph:sun-bold' : 'ph:moon-bold'" aria-hidden="true" />
            </Transition>
            <span class="sr-only">{{ isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro' }}</span>
          </button>

          <NuxtLink class="nav-cta" to="/hoja-de-vida">
            <span>Ver hoja de vida</span>
            <Icon name="ph:file-text-bold" aria-hidden="true" />
          </NuxtLink>
        </div>

        <button
          class="menu-toggle"
          type="button"
          :aria-expanded="menuOpen"
          aria-controls="mobile-navigation"
          aria-label="Abrir navegación"
          @click="menuOpen = !menuOpen"
        >
          <Icon :name="menuOpen ? 'ph:x-bold' : 'ph:list-bold'" aria-hidden="true" />
        </button>
      </nav>

      <Transition name="mobile-menu">
        <div v-if="menuOpen" id="mobile-navigation" class="mobile-nav">
          <a v-for="item in navItems" :key="item.href" :href="`/${item.href}`" @click="menuOpen = false">
            <span>{{ item.label }}</span>
            <Icon name="ph:arrow-up-right" aria-hidden="true" />
          </a>
          <NuxtLink to="/hoja-de-vida" class="mobile-nav-highlight" @click="menuOpen = false">
            Ver hoja de vida
            <Icon name="ph:file-text-bold" aria-hidden="true" />
          </NuxtLink>
        </div>
      </Transition>
    </header>

    <main>
      <slot />
    </main>

    <footer class="site-footer">
      <div class="container footer-grid">
        <div>
          <span class="footer-kicker">PORTAFOLIO PROFESIONAL</span>
          <p class="footer-title">Sistemas que funcionan.<br /><em>Procesos que avanzan.</em></p>
        </div>
        <div class="footer-meta">
          <span>Ecuador · Ingeniería de software</span>
          <span>Desarrollo integral · Automatización · IA aplicada</span>
        </div>
        <div class="footer-bottom">
          <span>© {{ new Date().getFullYear() }} · Disponible para construir lo que sigue.</span>
          <a href="/#inicio">Volver arriba <Icon name="ph:arrow-up-bold" aria-hidden="true" /></a>
        </div>
      </div>
    </footer>

    <aside v-if="showChatbot" class="chatbot" :class="{ 'is-open': chatOpen }" aria-label="Chat profesional de Alex">
      <a v-if="!chatOpen" class="whatsapp-fab" :href="whatsappContactUrl" target="_blank" rel="noopener noreferrer" aria-label="Escríbeme directamente por WhatsApp" title="Escríbeme por WhatsApp">
        <img src="https://cdn.simpleicons.org/whatsapp/FFFFFF" alt="" />
      </a>
      <Transition name="chatbot-pop">
        <section v-if="chatOpen" class="chatbot-panel" aria-label="Conversación con Alex">
          <header class="chatbot-header">
            <div class="chatbot-header-identity">
              <span class="chatbot-mini-robot" aria-hidden="true">
                <img src="/images/ay-chatbot.png" alt="" />
              </span>
              <div>
                <strong>Alex · portafolio profesional</strong>
                <span>Pregúntame por mi experiencia</span>
              </div>
            </div>
            <button class="chatbot-close" type="button" aria-label="Cerrar chat de Alex" @click="chatOpen = false">
              <Icon name="ph:x-bold" aria-hidden="true" />
            </button>
          </header>

          <div ref="chatMessagesEl" class="chatbot-messages" aria-live="polite">
            <div v-for="(message, index) in chatMessages" :key="`${message.role}-${index}`" class="chatbot-message" :class="`chatbot-message--${message.role}`">
              {{ message.text }}
            </div>
            <div v-if="chatSending" class="chatbot-message chatbot-message--assistant chatbot-typing">Alex está pensando...</div>
          </div>

          <form class="chatbot-form" @submit.prevent="sendChatMessage">
            <label class="sr-only" for="ay-chat-input">Escribe tu pregunta</label>
            <input ref="chatInputEl" id="ay-chat-input" v-model="chatDraft" type="text" autocomplete="off" placeholder="¿Qué quieres saber sobre mi experiencia?" :disabled="chatSending" />
            <button class="chatbot-send" type="submit" aria-label="Enviar pregunta" :disabled="chatSending || !chatDraft.trim()">
              <Icon name="ph:paper-plane-tilt-bold" aria-hidden="true" />
            </button>
          </form>
          <p class="chatbot-scope">Respondo solo sobre mi perfil profesional.</p>
        </section>
      </Transition>

      <button class="chatbot-launcher" type="button" :aria-expanded="chatOpen" aria-label="Abrir chat de Alex" title="Habla con Alex" @click="chatOpen = !chatOpen">
        <span class="chatbot-robot-art" aria-hidden="true">
          <img src="/images/ay-chatbot.png" alt="" />
        </span>
      </button>
    </aside>
  </div>
</template>
