<script setup lang="ts">
useHead({
  title: "Hoja de vida | Alex Fabian Yamba Auqui",
  meta: [
    {
      name: "description",
      content: "Hoja de vida de Alex Fabian Yamba Auqui, analista de tecnología e información e ingeniero de software.",
    },
  ],
})

type Level = "Avanzado" | "Medio" | "Básico"

const cvLogos = {
  pdf: "https://api.iconify.design/simple-icons/adobeacrobatreader.svg?color=%23EC1C24",
  outlook: "https://api.iconify.design/simple-icons/microsoftoutlook.svg?color=%230078D4",
  whatsapp: "https://cdn.simpleicons.org/whatsapp/25D366",
  linkedin: "https://svgl.app/library/linkedin.svg",
}

const experience = [
  {
    role: "Analista de Tecnología e Información",
    company: "Cooperativa Alianza del Valle",
    period: "Ago. 2015 – Actualidad",
    detail: "Desarrollo web transaccional, automatizaciones con n8n y Power Automate, integraciones con Core Bancario, despliegues de IA e infraestructura.",
  },
  {
    role: "Developer II",
    company: "Visonex",
    period: "Feb. 2015 – Jul. 2015",
    detail: "Mantenimiento de aplicaciones empresariales y de un framework de reportes versionado en Team Foundation Server.",
  },
  {
    role: "Desarrollador",
    company: "Sifizsoft",
    period: "Abr. 2012 – Feb. 2015",
    detail: "Desarrollo de módulos y soluciones Oracle PL/SQL, incluyendo paquetes, funciones y procedimientos almacenados.",
  },
  {
    role: "Ayudante de Cátedra",
    company: "Universidad Politécnica Salesiana",
    period: "Sep. 2011 – Feb. 2012",
    detail: "Preparación de clases, acompañamiento académico y supervisión de tareas estudiantiles.",
  },
  {
    role: "Ayudante de Cátedra y Soporte",
    company: "Colegio Particular de las Américas",
    period: "Sep. 2010 – Feb. 2011",
    detail: "Mantenimiento de laboratorios, soporte de hardware, redes con fundamentos CCNA y apoyo docente.",
  },
]

const education = [
  {
    title: "Magíster en Desarrollo de Aplicaciones Web",
    institution: "Universidad Politécnica Salesiana",
    period: "May. 2022 – May. 2023",
  },
  {
    title: "Ingeniero de Sistemas",
    institution: "Universidad Politécnica Salesiana",
    period: "2006 – 2012",
  },
]

const skillGroups: Array<{ title: string; icon: string; skills: Array<{ name: string; level: Level }> }> = [
  {
    title: "Backend y bases de datos",
    icon: "ph:database-bold",
    skills: [
      { name: "C# / .NET / .NET Core", level: "Avanzado" },
      { name: "SQL Server", level: "Avanzado" },
      { name: "ASP.NET MVC / AJAX", level: "Medio" },
      { name: "PostgreSQL", level: "Medio" },
      { name: "Oracle / PL/SQL", level: "Medio" },
      { name: "Sybase", level: "Medio" },
      { name: "Supabase / Qdrant", level: "Medio" },
      { name: "Java", level: "Medio" },
      { name: "C++ / Visual Basic", level: "Básico" },
      { name: "PHP / MySQL", level: "Básico" },
    ],
  },
  {
    title: "Frontend y experiencia web",
    icon: "ph:browser-bold",
    skills: [
      { name: "Vue.js", level: "Avanzado" },
      { name: "Nuxt / Vuetify", level: "Avanzado" },
      { name: "Bootstrap", level: "Avanzado" },
      { name: "JavaScript", level: "Medio" },
      { name: "HTML / CSS / Responsive", level: "Medio" },
      { name: "TypeScript", level: "Básico" },
      { name: "Tailwind CSS", level: "Básico" },
      { name: "Figma / Maze / Flex", level: "Básico" },
    ],
  },
  {
    title: "IA, modelos y agentes",
    icon: "ph:brain-bold",
    skills: [
      { name: "GPT-OSS / Antigravity", level: "Avanzado" },
      { name: "Google Flow / Veo 3 / Whisk", level: "Avanzado" },
      { name: "Ollama / Whisper", level: "Medio" },
      { name: "Gemma / Mistral / DeepSeek", level: "Medio" },
      { name: "Claude AI / Claude Code / Codex", level: "Medio" },
      { name: "NotebookLM", level: "Medio" },
    ],
  },
  {
    title: "Ecosistema de negocio",
    icon: "ph:plugs-connected-bold",
    skills: [
      { name: "Denarius (Core Bancario)", level: "Avanzado" },
      { name: "Biometrik (facial / huella)", level: "Avanzado" },
      { name: "Anyway / Keos (SMS / correo)", level: "Avanzado" },
      { name: "Telegram API", level: "Avanzado" },
      { name: "Webhooks / REST APIs", level: "Avanzado" },
    ],
  },
  {
    title: "Infraestructura, cloud y DevOps",
    icon: "ph:cloud-check-bold",
    skills: [
      { name: "IIS", level: "Avanzado" },
      { name: "Git / GitHub / Azure DevOps / TFS", level: "Avanzado" },
      { name: "Docker / Dokploy / Portainer", level: "Medio" },
      { name: "Cloudflare / SSL / JWT", level: "Medio" },
      { name: "Linux / FortiAuthenticator", level: "Básico" },
      { name: "Active Directory / GLPI", level: "Básico" },
      { name: "Redes CCNA / Hardware", level: "Básico" },
    ],
  },
  {
    title: "Arquitectura y herramientas",
    icon: "ph:tree-structure-bold",
    skills: [
      { name: "POO / arquitectura por capas", level: "Avanzado" },
      { name: "Evolution API / Postman / Bruno", level: "Avanzado" },
      { name: "SOLID / Scrum / Office", level: "Medio" },
      { name: "n8n / Chatwoot / Vapi / Cursor", level: "Medio" },
      { name: "Flutter / Dart / Ionic", level: "Medio" },
      { name: "Power Automate / ITIL / Android", level: "Básico" },
    ],
  },
]

const projects = [
  {
    title: "Plataforma web transaccional",
    icon: "ph:laptop-bold",
    detail: "Desarrollo e implementación del canal web transaccional de Cooperativa Alianza del Valle, con operaciones financieras seguras y escalables.",
  },
  {
    title: "Arcatek: monitoreo",
    icon: "ph:chart-line-up-bold",
    detail: "Módulo de monitoreo de logs y trazabilidad de transacciones de usuarios en tiempo real para soporte y auditoría.",
  },
  {
    title: "Arcatek: clientes referidos",
    icon: "ph:users-three-bold",
    detail: "Gestión y venta de productos financieros: tarjetas de débito, enrolamiento en la app, créditos e inversiones.",
  },
  {
    title: "Arcatek: control y antifraude",
    icon: "ph:shield-check-bold",
    detail: "Bloqueo de usuarios y dispositivos, validación de listas negras y reglas de control sobre pagos directos.",
  },
  {
    title: "Satélite de analistas digitales",
    icon: "ph:clipboard-text-bold",
    detail: "Revisión de solicitudes digitales de crédito y cuentas con biometría, documentos PDF y flujos completos de decisión.",
  },
  {
    title: "Migración de Core Bancario",
    icon: "ph:database-bold",
    detail: "Migración íntegra y estructurada de información histórica desde Cobis hacia el nuevo Core Bancario Denarius.",
  },
  {
    title: "Portafolio de inversiones internas",
    icon: "ph:coins-bold",
    detail: "Registro de inversiones, control de fondos y generación de reportes y estructuras normativas RML, I01 e I02.",
  },
  {
    title: "Automatización judicial",
    icon: "ph:gavel-bold",
    detail: "Flujo con n8n e IA que interpreta correos legales, extrae información, notifica y agenda recordatorios.",
  },
  {
    title: "IA y DevOps autohospedado",
    icon: "ph:hard-drives-bold",
    detail: "Orquestación on-premise de LLMs, n8n, Qdrant y servicios con Docker, Dokploy, Portainer y Cloudflare; incluye bots BI y RAG.",
  },
]

</script>

<template>
  <div class="cv-page">
    <div class="cv-shell">
      <div class="cv-toolbar" aria-label="Acciones de la hoja de vida">
        <NuxtLink class="cv-back-link" to="/">
          <Icon name="ph:arrow-left-bold" aria-hidden="true" />
          Volver al portafolio
        </NuxtLink>
        <a class="cv-print-button" href="/documents/hoja-de-vida-alex-fabian-yamba-auqui.pdf" download>
          <img class="cv-brand-icon" :src="cvLogos.pdf" alt="" />
          Descargar hoja de vida en PDF
        </a>
      </div>

      <header class="cv-hero-panel">
        <div class="cv-hero-orb cv-hero-orb--one" aria-hidden="true" />
        <div class="cv-hero-orb cv-hero-orb--two" aria-hidden="true" />
        <img class="cv-profile-image" src="/images/perfil-profesional.png" alt="Retrato profesional de Alex Fabian Yamba Auqui" />
        <div class="cv-hero-copy">
          <p class="cv-kicker">Hoja de vida · Ingeniería de software</p>
          <h1>Alex Fabian<br />Yamba Auqui</h1>
          <h2><Icon name="ph:code-bold" aria-hidden="true" /> Analista de Tecnología e Información</h2>
          <p class="cv-summary">Ingeniero de Sistemas con más de 11 años de experiencia en el sector financiero. Especialista en arquitecturas web, integración de APIs con Core Bancario, automatización inteligente, seguridad antifraude e infraestructura local de inteligencia artificial.</p>
          <div class="cv-contact-list" aria-label="Datos de contacto">
            <a href="mailto:afyambaa@outlook.com"><img class="cv-brand-icon" :src="cvLogos.outlook" alt="" /> afyambaa@outlook.com</a>
            <a href="https://wa.me/593958888872" target="_blank" rel="noreferrer"><img class="cv-brand-icon" :src="cvLogos.whatsapp" alt="" /> 095 888 8872</a>
            <a href="https://www.linkedin.com/in/alex-yamba-69913a187/" target="_blank" rel="noreferrer"><img class="cv-brand-icon" :src="cvLogos.linkedin" alt="" /> LinkedIn</a>
            <a href="https://ay-portafolio-profesional.transformaia.com" target="_blank" rel="noreferrer"><Icon name="ph:globe-bold" aria-hidden="true" /> Portafolio web</a>
            <span><Icon name="ph:map-pin-bold" mode="svg" aria-hidden="true" /> Quito, Ecuador</span>
          </div>
        </div>
      </header>

      <div class="cv-grid">
        <aside class="cv-column cv-column--side">
          <section class="cv-panel">
            <div class="cv-panel-heading">
              <span><Icon name="ph:briefcase-bold" aria-hidden="true" /></span>
              <h2>Experiencia laboral</h2>
            </div>
            <div class="cv-timeline">
              <article v-for="item in experience" :key="`${item.company}-${item.period}`" class="cv-timeline-item">
                <h3>{{ item.role }}</h3>
                <strong>{{ item.company }}</strong>
                <time>{{ item.period }}</time>
                <p>{{ item.detail }}</p>
              </article>
            </div>
          </section>

          <section class="cv-panel">
            <div class="cv-panel-heading">
              <span><Icon name="ph:graduation-cap-bold" aria-hidden="true" /></span>
              <h2>Educación</h2>
            </div>
            <div class="cv-education-list">
              <article v-for="item in education" :key="item.title">
                <h3>{{ item.title }}</h3>
                <strong>{{ item.institution }}</strong>
                <time>{{ item.period }}</time>
              </article>
            </div>
          </section>

          <section class="cv-panel cv-reference-panel">
            <div class="cv-panel-heading">
              <span><Icon name="ph:users-four-bold" aria-hidden="true" /></span>
              <h2>Referencias</h2>
            </div>
            <Icon name="ph:shield-check-bold" aria-hidden="true" />
            <p>Referencias laborales disponibles a solicitud. Sus datos de contacto se comparten de forma privada y con el contexto adecuado.</p>
            <a href="mailto:afyambaa@outlook.com?subject=Solicitud%20de%20referencias%20laborales">Solicitar referencias <Icon name="ph:arrow-up-right-bold" aria-hidden="true" /></a>
          </section>
        </aside>

        <main class="cv-column cv-column--main">
          <section class="cv-panel">
            <div class="cv-section-heading">
              <div class="cv-panel-heading">
                <span><Icon name="ph:stack-bold" aria-hidden="true" /></span>
                <h2>Habilidades y stack tecnológico</h2>
              </div>
              <div class="cv-level-key" aria-label="Niveles de dominio">
                <span><i class="is-advanced" /> Avanzado</span>
                <span><i class="is-medium" /> Medio</span>
                <span><i class="is-basic" /> Básico</span>
              </div>
            </div>

            <div class="cv-skill-groups">
              <article v-for="group in skillGroups" :key="group.title" class="cv-skill-group">
                <h3><Icon :name="group.icon" aria-hidden="true" /> {{ group.title }}</h3>
                <div class="cv-skill-list">
                  <span v-for="skill in group.skills" :key="skill.name" class="cv-skill-chip">
                    {{ skill.name }}
                    <small :class="`is-${skill.level.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')}`">{{ skill.level }}</small>
                  </span>
                </div>
              </article>
            </div>
          </section>

          <section class="cv-panel">
            <div class="cv-panel-heading">
              <span><Icon name="ph:star-bold" aria-hidden="true" /></span>
              <h2>Proyectos destacados</h2>
            </div>
            <div class="cv-project-grid">
              <article v-for="project in projects" :key="project.title" class="cv-project-card">
                <span><Icon :name="project.icon" aria-hidden="true" /></span>
                <div>
                  <h3>{{ project.title }}</h3>
                  <p>{{ project.detail }}</p>
                </div>
              </article>
            </div>
          </section>
        </main>
      </div>

      <p class="cv-footer-note">Hoja de vida interactiva · Alex Fabian Yamba Auqui · {{ new Date().getFullYear() }}</p>
    </div>
  </div>
</template>
