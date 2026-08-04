<script setup lang="ts">
const route = useRoute()
const menuOpen = ref(false)
const isScrolled = ref(false)

const navItems = [
  { label: "Sobre mí", href: "#sobre-mi" },
  { label: "Especialidades", href: "#especialidades" },
  { label: "Proyectos", href: "#proyectos" },
  { label: "Trayectoria", href: "#trayectoria" },
]

const updateScroll = () => {
  isScrolled.value = window.scrollY > 24
}

onMounted(() => {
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
          <span class="brand-symbol">AY</span>
          <span class="brand-copy">
            <strong>INGENIERÍA</strong>
            <span>DE SOFTWARE</span>
          </span>
        </NuxtLink>

        <div class="desktop-nav">
          <a v-for="item in navItems" :key="item.href" :href="`/${item.href}`">{{ item.label }}</a>
        </div>

        <a class="nav-cta" href="/#contacto">
          <span>Hablemos</span>
          <Icon name="ph:arrow-up-right-bold" aria-hidden="true" />
        </a>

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
          <a href="/#contacto" class="mobile-nav-highlight" @click="menuOpen = false">
            Hablemos de un reto
            <Icon name="ph:arrow-right-bold" aria-hidden="true" />
          </a>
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
          <span>Full stack · Automatización · IA aplicada</span>
        </div>
        <div class="footer-bottom">
          <span>© {{ new Date().getFullYear() }} · Disponible para construir lo que sigue.</span>
          <a href="/#inicio">Volver arriba <Icon name="ph:arrow-up-bold" aria-hidden="true" /></a>
        </div>
      </div>
    </footer>
  </div>
</template>
