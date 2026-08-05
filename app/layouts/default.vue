<script setup lang="ts">
const route = useRoute()
const menuOpen = ref(false)
const isScrolled = ref(false)
const isDark = ref(false)
const themeStorageKey = "portfolio-theme-v2"

const navItems = [
  { label: "Ruta", href: "#ruta" },
  { label: "Especialidades", href: "#especialidades" },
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

onMounted(() => {
  localStorage.removeItem("portfolio-theme")
  isDark.value = localStorage.getItem(themeStorageKey) === "dark"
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
  </div>
</template>
