<script setup lang="ts">
useHead({
  title: "AY Ingeniería de software | Portafolio profesional",
  meta: [
    {
      name: "description",
      content: "Portafolio profesional de un ingeniero de software especializado en sistemas transaccionales, automatización, integraciones e inteligencia artificial aplicada.",
    },
  ],
})

type BrandLogo = string | { light: string; dark: string }
type Skill = { name: string; description: string; group: string; icon: string; logos?: BrandLogo[] }
type Tool = { name: string; icon: string; group: string; featured?: boolean; logo?: BrandLogo }
type KnowledgeLevel = "Avanzado" | "Medio" | "Básico"

const svglLogos = {
  csharp: "https://svgl.app/library/csharp.svg",
  dotnet: "https://svgl.app/library/dotnet.svg",
  javascript: "https://svgl.app/library/javascript.svg",
  yarn: "https://cdn.simpleicons.org/yarn/2C8EBB",
  pnpm: "https://cdn.simpleicons.org/pnpm/F69220",
  typescript: "https://svgl.app/library/typescript.svg",
  vue: "https://svgl.app/library/vue.svg",
  nuxt: "https://svgl.app/library/nuxt.svg",
  tailwind: "https://svgl.app/library/tailwindcss.svg",
  vuetify: "https://svgl.app/library/vuetify.svg",
  bootstrap: "https://svgl.app/library/bootstrap.svg",
  sqlServer: "https://svgl.app/library/sql-server.svg",
  docker: "https://svgl.app/library/docker.svg",
  n8n: "https://svgl.app/library/n8n.svg",
  supabase: "https://svgl.app/library/supabase.svg",
  postgresql: "https://svgl.app/library/postgresql.svg",
  qdrant: {
    light: "https://svgl.app/library/qdrant-icon-light.svg",
    dark: "https://svgl.app/library/qdrant-icon-dark.svg",
  },
  claude: "https://svgl.app/library/claude-ai-icon.svg",
  codex: {
    light: "https://svgl.app/library/codex_light.svg",
    dark: "https://svgl.app/library/codex_dark.svg",
  },
  opencode: {
    light: "https://svgl.app/library/opencode.svg",
    dark: "https://svgl.app/library/opencode-dark.svg",
  },
  cursor: {
    light: "https://svgl.app/library/cursor_light.svg",
    dark: "https://svgl.app/library/cursor_dark.svg",
  },
  postman: "https://svgl.app/library/postman.svg",
  apidog: "https://svgl.app/library/apidog.svg",
  visualStudio: "https://svgl.app/library/visual-studio.svg",
  visualStudioCode: "https://svgl.app/library/vscode.svg",
  teams: "https://svgl.app/library/microsoft-teams.svg",
  microsoft: "https://svgl.app/library/microsoft.svg",
  outlook: "https://api.iconify.design/simple-icons/microsoftoutlook.svg?color=%230078D4",
  microsoftTodo: "https://svgl.app/library/microsoft-todo.svg",
  powerToys: "https://svgl.app/library/powertoys.svg",
  whatsapp: "https://cdn.simpleicons.org/whatsapp/25D366",
  linkedin: "https://svgl.app/library/linkedin.svg",
  pdf: "https://cdn.simpleicons.org/adobeacrobatreader/EC1C24",
  nodejs: "https://cdn.simpleicons.org/nodedotjs/5FA04E",
  googleCloud: "https://svgl.app/library/google-cloud.svg",
  cloudflare: "https://svgl.app/library/cloudflare.svg",
  googleDrive: "https://cdn.simpleicons.org/googledrive/4285F4",
  oneDrive: "https://svgl.app/library/microsoft-onedrive.svg",
  notion: "https://svgl.app/library/notion.svg",
  antigravity: "https://svgl.app/library/antigravity.svg",
  whisperX: "https://api.iconify.design/mdi/microphone.svg",
  openRouter: "https://cdn.simpleicons.org/openrouter/6366F1",
  qwen: "https://cdn.simpleicons.org/qwen/615EFF",
  anthropic: "https://cdn.simpleicons.org/anthropic/D97757",
  chatgpt: "https://svgl.app/library/openai.svg",
  gemini: "https://svgl.app/library/gemini.svg",
  deepseek: "https://cdn.simpleicons.org/deepseek/4D6BFE",
  openWebUi: "https://raw.githubusercontent.com/open-webui/open-webui/main/static/favicon.png",
  huggingface: "https://cdn.simpleicons.org/huggingface/FFD21E",
  mistral: "https://cdn.simpleicons.org/mistralai/FF7000",
  markdown: "https://cdn.simpleicons.org/markdown/FFFFFF",
  androidStudio: "https://cdn.simpleicons.org/androidstudio/3DDC84",
  bitwarden: "https://svgl.app/library/bitwarden.svg",
  dokploy: "https://raw.githubusercontent.com/Dokploy/dokploy/canary/apps/dokploy/public/logo.svg",
  coolify: "https://cdn.simpleicons.org/coolify/6B7280",
  portainer: "https://cdn.simpleicons.org/portainer/13BEF9",
  glpi: "https://raw.githubusercontent.com/glpi-project/glpi/master/public/pics/logos/logo-GLPI-100-black.png",
  odoo: "https://cdn.simpleicons.org/odoo/714B67",
  sybase: "https://cdn.simpleicons.org/sap/008FD3",
  ollama: {
    light: "https://svgl.app/library/ollama_light.svg",
    dark: "https://svgl.app/library/ollama_dark.svg",
  },
  git: "https://svgl.app/library/git.svg",
}

const heroBrands = [
  { name: "C#", logo: svglLogos.csharp },
  { name: ".NET", logo: svglLogos.dotnet },
  { name: "Vue", logo: svglLogos.vue },
  { name: "SQL Server", logo: svglLogos.sqlServer },
  { name: "Nuxt", logo: svglLogos.nuxt },
  { name: "Anthropic", logo: svglLogos.anthropic },
  { name: "ChatGPT", logo: svglLogos.chatgpt },
  { name: "Gemini", logo: svglLogos.gemini },
]

const carouselRows = [
  {
    label: "Desarrollo full stack",
    brands: [
      { name: "C#", logo: svglLogos.csharp, href: "https://learn.microsoft.com/dotnet/csharp/" },
      { name: ".NET", logo: svglLogos.dotnet, href: "https://dotnet.microsoft.com/" },
      { name: "JavaScript", logo: svglLogos.javascript, href: "https://developer.mozilla.org/docs/Web/JavaScript" },
      { name: "TypeScript", logo: svglLogos.typescript, href: "https://www.typescriptlang.org/" },
      { name: "Node.js", logo: svglLogos.nodejs, href: "https://nodejs.org/" },
      { name: "Vue", logo: svglLogos.vue, href: "https://vuejs.org/" },
      { name: "Nuxt", logo: svglLogos.nuxt, href: "https://nuxt.com/" },
      { name: "Tailwind CSS", logo: svglLogos.tailwind, href: "https://tailwindcss.com/" },
      { name: "Vuetify", logo: svglLogos.vuetify, href: "https://vuetifyjs.com/" },
      { name: "Bootstrap", logo: svglLogos.bootstrap, href: "https://getbootstrap.com/" },
      { name: "Markdown", logo: svglLogos.markdown, href: "https://www.markdownguide.org/" },
      { name: "Android Studio", logo: svglLogos.androidStudio, href: "https://developer.android.com/studio" },
    ],
  },
  {
    label: "Microsoft, IA y automatización",
    brands: [
      { name: "Microsoft", logo: svglLogos.microsoft, href: "https://www.microsoft.com/" },
      { name: "Outlook", logo: svglLogos.outlook, href: "https://outlook.live.com/" },
      { name: "Power Automate", logo: svglLogos.microsoft, href: "https://www.microsoft.com/microsoft-365/business/automate" },
      { name: "PowerToys", logo: svglLogos.powerToys, href: "https://learn.microsoft.com/windows/powertoys/" },
      { name: "Microsoft To Do", logo: svglLogos.microsoftTodo, href: "https://to-do.office.com/" },
      { name: "OpenRouter", logo: svglLogos.openRouter, href: "https://openrouter.ai/" },
      { name: "Qwen", logo: svglLogos.qwen, href: "https://qwenlm.github.io/" },
      { name: "Anthropic", logo: svglLogos.anthropic, href: "https://www.anthropic.com/" },
      { name: "ChatGPT", logo: svglLogos.chatgpt, href: "https://chatgpt.com/" },
      { name: "Gemini", logo: svglLogos.gemini, href: "https://gemini.google.com/" },
      { name: "Google Antigravity", logo: svglLogos.antigravity, href: "https://antigravity.google/" },
      { name: "Whisper-X", logo: svglLogos.whisperX, href: "https://github.com/m-bain/whisperX" },
      { name: "DeepSeek", logo: svglLogos.deepseek, href: "https://www.deepseek.com/" },
      { name: "Mistral", logo: svglLogos.mistral, href: "https://mistral.ai/" },
      { name: "Hugging Face", logo: svglLogos.huggingface, href: "https://huggingface.co/" },
    ],
  },
  {
    label: "Datos, nube y operación",
    brands: [
      { name: "Docker", logo: svglLogos.docker, href: "https://www.docker.com/" },
      { name: "n8n", logo: svglLogos.n8n, href: "https://n8n.io/" },
      { name: "Supabase", logo: svglLogos.supabase, href: "https://supabase.com/" },
      { name: "PostgreSQL", logo: svglLogos.postgresql, href: "https://www.postgresql.org/" },
      { name: "SQL Server", logo: svglLogos.sqlServer, href: "https://www.microsoft.com/sql-server" },
      { name: "Sybase", logo: svglLogos.sybase, href: "https://www.sap.com/products/technology-platform/sybase-ase.html" },
      { name: "Google Cloud", logo: svglLogos.googleCloud, href: "https://cloud.google.com/" },
      { name: "Cloudflare", logo: svglLogos.cloudflare, href: "https://www.cloudflare.com/" },
      { name: "Google Drive", logo: svglLogos.googleDrive, href: "https://drive.google.com/" },
      { name: "OneDrive", logo: svglLogos.oneDrive, href: "https://onedrive.live.com/" },
      { name: "Notion", logo: svglLogos.notion, href: "https://www.notion.so/" },
      { name: "Open WebUI", logo: svglLogos.openWebUi, href: "https://openwebui.com/" },
      { name: "Bitwarden", logo: svglLogos.bitwarden, href: "https://bitwarden.com/" },
      { name: "Dokploy", logo: svglLogos.dokploy, href: "https://dokploy.com/" },
      { name: "Coolify", logo: svglLogos.coolify, href: "https://coolify.io/" },
      { name: "Portainer", logo: svglLogos.portainer, href: "https://www.portainer.io/" },
      { name: "GLPI", logo: svglLogos.glpi, href: "https://glpi-project.org/" },
      { name: "Odoo", logo: svglLogos.odoo, href: "https://www.odoo.com/" },
    ],
  },
]

const carouselLoopFor = (brands: typeof carouselRows[number]["brands"]) => [...brands, ...brands]

const sectionLinks = [
  { number: "01", title: "Perfil personal", text: "La forma en que conecto negocio, operación y tecnología.", href: "#sobre-mi", icon: "ph:user-circle-bold" },
  { number: "02", title: "Tecnologías y habilidades", text: "Herramientas, experiencia aplicada y nivel de dominio.", href: "#tecnologias", icon: "ph:circles-three-plus-bold" },
  { number: "03", title: "Proyectos", text: "Casos de crédito, IA, identidad y automatización.", href: "#proyectos", icon: "ph:stack-bold" },
  { number: "04", title: "Experiencia", text: "Más de una década aprendiendo en producción.", href: "#trayectoria", icon: "ph:briefcase-bold" },
  { number: "05", title: "Formación", text: "La base académica detrás de la práctica.", href: "#formacion", icon: "ph:graduation-cap-bold" },
  { number: "06", title: "Referencias", text: "Experiencia verificable y referencias disponibles.", href: "#referencias", icon: "ph:seal-check-bold" },
  { number: "07", title: "Intereses", text: "Las preguntas que guían lo que sigo construyendo.", href: "#intereses", icon: "ph:compass-tool-bold" },
]

const isDarkTheme = ref(false)
let themeObserver: MutationObserver | null = null
let revealObserver: IntersectionObserver | null = null
const syncTheme = () => {
  isDarkTheme.value = document.documentElement.dataset.theme !== "light"
}
const logoFor = (item: { logo?: BrandLogo }) => {
  if (!item.logo) return ""
  return typeof item.logo === "string" ? item.logo : isDarkTheme.value ? item.logo.dark : item.logo.light
}
const scrollCarousel = (event: WheelEvent) => {
  if (Math.abs(event.deltaY) <= Math.abs(event.deltaX)) return
  event.preventDefault()
  ;(event.currentTarget as HTMLElement).scrollLeft += event.deltaY
}

onMounted(() => {
  document.documentElement.classList.add("has-js")
  syncTheme()
  themeObserver = new MutationObserver(syncTheme)
  themeObserver.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] })

  const revealTargets = document.querySelectorAll<HTMLElement>("[data-reveal]")
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
    revealTargets.forEach((target) => target.classList.add("is-visible"))
  } else {
    revealObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible")
          revealObserver?.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12 })
    revealTargets.forEach((target) => revealObserver?.observe(target))
  }
})

onBeforeUnmount(() => {
  themeObserver?.disconnect()
  revealObserver?.disconnect()
})

const stats = [
  { value: "11+", label: "años construyendo software" },
  { value: "360°", label: "visión de producto y operación" },
  { value: "24/7", label: "automatización y monitoreo" },
  { value: "1", label: "obsesión: simplificar lo complejo" },
]

const skillFilters = ["Todos", "Desarrollo integral", "Automatización e IA", "Integraciones", "Datos y plataformas", "Infraestructura"]
const activeSkillFilter = ref("Todos")

const skills: Skill[] = [
  { name: "C# + .NET", description: "APIs RESTful, servicios backend y reglas de negocio para entornos empresariales.", group: "Desarrollo integral", icon: "ph:brackets-curly-bold" },
  { name: "Vue + Nuxt", description: "Interfaces SPA, sitios corporativos y canales digitales responsivos.", group: "Desarrollo integral", icon: "ph:browser-bold" },
  { name: "Tailwind + Vuetify + Bootstrap", description: "Sistemas visuales y componentes UI para construir interfaces consistentes y rápidas.", group: "Desarrollo integral", icon: "ph:paint-brush-bold" },
  { name: "TypeScript", description: "Arquitecturas frontend mantenibles y contratos claros entre capas.", group: "Desarrollo integral", icon: "ph:code-bold" },
  { name: "SQL Server", description: "Consulta, registro y procesamiento de información financiera.", group: "Desarrollo integral", icon: "ph:database-bold" },
  { name: "n8n + Power Automate", description: "Workflows operativos que reducen tareas repetitivas y tiempos de respuesta.", group: "Automatización e IA", icon: "ph:flow-arrow-bold" },
  { name: "Ollama + LLMs", description: "Modelos locales con Gemma, Mistral, DeepSeek y GPT-OSS.", group: "Automatización e IA", icon: "ph:brain-bold" },
  { name: "Agentes inteligentes", description: "Lectura, interpretación y acción sobre correos, datos y solicitudes.", group: "Automatización e IA", icon: "ph:robot-bold" },
  { name: "Whisper + bots", description: "Transcripción de audio y atención continua conectada a sistemas empresariales.", group: "Automatización e IA", icon: "ph:microphone-stage-bold" },
  { name: "Codex + Claude Code", description: "Asistentes de programación para explorar, construir, documentar y revisar soluciones.", group: "Automatización e IA", icon: "ph:code-block-bold" },
  { name: "Supabase + PostgreSQL", description: "Datos, autenticación y servicios backend para productos que necesitan velocidad de entrega.", group: "Datos y plataformas", icon: "ph:database-bold" },
  { name: "Qdrant + búsqueda semántica", description: "Bases vectoriales para recuperar contexto y alimentar agentes inteligentes.", group: "Datos y plataformas", icon: "ph:magnifying-glass-bold" },
  { name: "APIs + Webhooks", description: "Integraciones entre sistemas internos, proveedores y plataformas financieras.", group: "Integraciones", icon: "ph:plugs-connected-bold" },
  { name: "Postman + Apidog + Bruno", description: "Diseño, prueba y documentación de APIs antes de llevarlas a producción.", group: "Integraciones", icon: "ph:paper-plane-tilt-bold" },
  { name: "Core Bancario", description: "Endpoints Denarius para consulta, validación y procesamiento transaccional.", group: "Integraciones", icon: "ph:bank-bold" },
  { name: "Identidad + biometría", description: "Active Directory, huella dactilar y reconocimiento facial.", group: "Integraciones", icon: "ph:fingerprint-bold" },
  { name: "Anyway + Keos", description: "Mensajería corporativa, notificaciones y coordinación con proveedores externos.", group: "Integraciones", icon: "ph:chat-circle-dots-bold" },
  { name: "Docker", description: "Entornos reproducibles para desplegar aplicaciones y servicios.", group: "Infraestructura", icon: "ph:cube-bold" },
  { name: "IIS + Linux", description: "Administración y publicación de aplicaciones en infraestructura híbrida.", group: "Infraestructura", icon: "ph:hard-drives-bold" },
  { name: "Seguridad aplicada", description: "SSL, Mutual TLS, JWT, proxies inversos y prevención de phishing.", group: "Infraestructura", icon: "ph:shield-check-bold" },
  { name: "Git + DevOps", description: "Flujos de código con GitHub, Azure DevOps y Team Foundation Server.", group: "Infraestructura", icon: "ph:git-branch-bold" },
  { name: "Visual Studio + Cursor", description: "Entornos de desarrollo para resolver desde el backend empresarial hasta la interfaz final.", group: "Desarrollo integral", icon: "ph:code-bold" },
]

const skillLogoMap: Record<string, BrandLogo[]> = {
  "C# + .NET": [svglLogos.csharp, svglLogos.dotnet],
  "Vue + Nuxt": [svglLogos.vue, svglLogos.nuxt],
  "Tailwind + Vuetify + Bootstrap": [svglLogos.tailwind, svglLogos.vuetify, svglLogos.bootstrap],
  TypeScript: [svglLogos.typescript],
  "SQL Server": [svglLogos.sqlServer],
  "n8n + Power Automate": [svglLogos.n8n],
  "Ollama + LLMs": [svglLogos.ollama],
  "Codex + Claude Code": [svglLogos.codex, svglLogos.claude],
  "Supabase + PostgreSQL": [svglLogos.supabase, svglLogos.postgresql],
  "Qdrant + búsqueda semántica": [svglLogos.qdrant],
  "Postman + Apidog + Bruno": [svglLogos.postman, svglLogos.apidog],
  Docker: [svglLogos.docker],
  "Git + DevOps": [svglLogos.git],
  "Visual Studio + Cursor": [svglLogos.visualStudio, svglLogos.cursor],
}

const skillsWithLogos = skills.map((skill) => ({ ...skill, logos: skillLogoMap[skill.name] }))
const filteredSkills = computed(() => activeSkillFilter.value === "Todos" ? skillsWithLogos : skillsWithLogos.filter((skill) => skill.group === activeSkillFilter.value))

const focusAreas = [
  { number: "01", title: "Sistemas transaccionales", text: "Experiencias financieras donde cada validación, regla y respuesta importa.", icon: "ph:arrows-clockwise-bold" },
  { number: "02", title: "Automatización inteligente", text: "Workflows y agentes que convierten operaciones manuales en flujos observables.", icon: "ph:sparkle-bold" },
  { number: "03", title: "Integraciones seguras", text: "Conexiones confiables entre Core, APIs, biometría, identidad y proveedores.", icon: "ph:plugs-connected-bold" },
  { number: "04", title: "Infraestructura útil", text: "Publicar, proteger y monitorear software para que el equipo pueda confiar en él.", icon: "ph:activity-bold" },
]

const projects = [
  { id: "credit", index: "01", title: "Sistema de crédito digital", description: "Solución integral para gestionar crédito digital: interfaces web y móviles, reglas de negocio, validaciones, consumo de APIs e integración con servicios financieros.", tags: ["Web + móvil", "Reglas de negocio", "APIs", "Fintech"], icon: "ph:credit-card-bold" },
  { id: "core", index: "02", title: "Integración con Core Bancario Denarius", description: "APIs y endpoints para comunicar aplicaciones empresariales con el Core Bancario, facilitando consultas, validaciones y procesamiento de información transaccional.", tags: ["ASP.NET", ".NET Core", "REST", "Denarius"], icon: "ph:bank-bold" },
  { id: "mail", index: "03", title: "Automatización inteligente de correos", description: "Workflows con n8n y agentes de IA para detectar, leer, interpretar y procesar correos, generar notificaciones y ejecutar acciones automáticas.", tags: ["n8n", "Agentes IA", "Telegram", "Webhooks"], icon: "ph:envelope-simple-open-bold" },
  { id: "local-ai", index: "04", title: "Plataforma de IA autohospedada", description: "Infraestructura local de modelos de lenguaje con Ollama para automatización, análisis de información y protección de datos corporativos.", tags: ["Ollama", "Gemma", "Mistral", "DeepSeek"], icon: "ph:brain-bold" },
  { id: "identity", index: "05", title: "Validación biométrica de identidad", description: "Integración de huella dactilar y reconocimiento facial mediante APIs y scripts de Biometrik para fortalecer procesos transaccionales.", tags: ["Biometrik", "Identidad", "Huella", "Face ID"], icon: "ph:fingerprint-bold" },
  { id: "glpi", index: "06", title: "Gestión centralizada de servicios TI", description: "Implementación de GLPI para administrar tickets de soporte, activos tecnológicos, contratos y procesos de atención interna.", tags: ["GLPI", "Soporte", "Activos", "Procesos"], icon: "ph:lifebuoy-bold" },
  { id: "transactional-web", index: "07", title: "Plataforma web transaccional", description: "Desarrollo e implementación del canal web transaccional de Cooperativa Alianza del Valle, con operaciones financieras seguras, trazables y escalables.", tags: ["Canal digital", "Seguridad", "Finanzas", "Escalabilidad"], icon: "ph:browser-bold" },
  { id: "arcatek", index: "08", title: "Arcatek: monitoreo y antifraude", description: "Monitoreo de logs y trazabilidad en tiempo real, bloqueo de usuarios y dispositivos, validación de listas negras y reglas de control para pagos directos.", tags: ["Monitoreo", "Auditoría", "Antifraude", "Phishing"], icon: "ph:shield-check-bold" },
  { id: "digital-analysts", index: "09", title: "Satélite de analistas digitales", description: "Revisión integral de solicitudes de crédito y cuentas, con biometría facial y dactilar, documentos PDF y flujos de aprobación o rechazo.", tags: ["Crédito", "Biometría", "Documentos", "Workflow"], icon: "ph:clipboard-text-bold" },
  { id: "core-migration", index: "10", title: "Migración de Core Bancario", description: "Migración íntegra y estructurada de información histórica desde Cobis hacia Denarius, con intervención especializada sobre bases de datos.", tags: ["Cobis", "Denarius", "Migración", "Bases de datos"], icon: "ph:database-bold" },
  { id: "investments", index: "11", title: "Portafolio de inversiones internas", description: "Sistema para registrar inversiones, controlar fondos y generar reportes y estructuras normativas RML, I01 e I02.", tags: ["Inversiones", "Reportes", "RML", "Cumplimiento"], icon: "ph:chart-line-up-bold" },
  { id: "intelligent-bots", index: "12", title: "Bots inteligentes y analítica BI", description: "Bot de Telegram para consultar indicadores gerenciales con gráficos dinámicos y asistente web RAG entrenado con conocimiento institucional.", tags: ["Telegram", "RAG", "BI", "Qdrant"], icon: "ph:robot-bold" },
]

const timeline = [
  { date: "AGOSTO 2015 - ACTUALIDAD", role: "Analista de Tecnología e Información", company: "Cooperativa Alianza del Valle · Ecuador", description: "Desarrollo web transaccional, automatizaciones con n8n y Power Automate, integraciones con Core Bancario y despliegues de IA e infraestructura.", points: ["Desarrollo integral", "Crédito digital", "Automatización", "APIs empresariales"] },
  { date: "FEBRERO 2015 - JULIO 2015", role: "Developer II", company: "Visonex · Ecuador", description: "Mantenimiento de aplicaciones empresariales y de un framework de reportes versionado en Team Foundation Server.", points: ["Mantenimiento", "Reportes", "TFS"] },
  { date: "ABRIL 2012 - FEBRERO 2015", role: "Desarrollador", company: "Sifizsoft · Ecuador", description: "Desarrollo de módulos y soluciones de datos con Oracle PL/SQL, incluyendo paquetes, funciones y procedimientos almacenados.", points: ["Oracle", "PL/SQL", "Módulos empresariales"] },
  { date: "SEPTIEMBRE 2011 - FEBRERO 2012", role: "Ayudante de Cátedra", company: "Universidad Politécnica Salesiana · Ecuador", description: "Preparación y desarrollo de clases, acompañamiento académico y supervisión de tareas estudiantiles.", points: ["Docencia", "Acompañamiento", "Tecnología"] },
  { date: "SEPTIEMBRE 2010 - FEBRERO 2011", role: "Ayudante de Cátedra y Soporte", company: "Colegio Particular de las Américas · Ecuador", description: "Mantenimiento de laboratorios de cómputo, soporte de hardware y redes con fundamentos CCNA, además de apoyo docente.", points: ["Soporte", "Redes", "Hardware"] },
]

const toolkit: Tool[] = [
  { name: "C#", icon: "ph:brackets-curly-bold", group: "Construcción" },
  { name: ".NET / ASP.NET", icon: "ph:terminal-window-bold", group: "Construcción" },
  { name: "JavaScript", icon: "ph:file-js-bold", group: "Construcción" },
  { name: "TypeScript", icon: "ph:code-bold", group: "Construcción" },
  { name: "Yarn", icon: "ph:package-bold", group: "Construcción", featured: true },
  { name: "pnpm", icon: "ph:package-bold", group: "Construcción", featured: true },
  { name: "Vue.js", icon: "ph:browser-bold", group: "Construcción" },
  { name: "Nuxt", icon: "ph:stack-bold", group: "Construcción" },
  { name: "Tailwind CSS", icon: "ph:paint-brush-bold", group: "Construcción", featured: true },
  { name: "Vuetify", icon: "ph:palette-bold", group: "Construcción", featured: true },
  { name: "Bootstrap", icon: "ph:layout-bold", group: "Construcción", featured: true },
  { name: "Visual Studio", icon: "ph:code-bold", group: "Construcción", featured: true },
  { name: "Visual Studio Professional", icon: "ph:desktop-bold", group: "Construcción", featured: true },
  { name: "Visual Studio Code", icon: "ph:code-bold", group: "Construcción", featured: true },
  { name: "Cursor", icon: "ph:cursor-text-bold", group: "Construcción", featured: true },
  { name: "OpenCode", icon: "ph:terminal-window-bold", group: "Construcción", featured: true },
  { name: "POO / N-Tier", icon: "ph:tree-structure-bold", group: "Construcción" },
  { name: "Java", icon: "ph:coffee-bold", group: "Construcción" },
  { name: "C++", icon: "ph:code-bold", group: "Construcción" },
  { name: "Visual Basic", icon: "ph:code-bold", group: "Construcción" },
  { name: "PHP", icon: "ph:code-bold", group: "Construcción" },
  { name: "Flutter / Dart / Ionic", icon: "ph:device-mobile-bold", group: "Construcción" },
  { name: "Figma / Maze", icon: "ph:figma-logo-bold", group: "Construcción" },
  { name: "SQL Server", icon: "ph:database-bold", group: "Datos y búsqueda" },
  { name: "PostgreSQL", icon: "ph:database-bold", group: "Datos y búsqueda" },
  { name: "Oracle Database", icon: "ph:database-bold", group: "Datos y búsqueda" },
  { name: "Sybase", icon: "ph:database-bold", group: "Datos y búsqueda" },
  { name: "MySQL", icon: "ph:database-bold", group: "Datos y búsqueda" },
  { name: "Supabase", icon: "ph:cloud-bold", group: "Datos y búsqueda", featured: true },
  { name: "Qdrant", icon: "ph:circles-three-plus-bold", group: "Datos y búsqueda", featured: true },
  { name: "n8n", icon: "ph:flow-arrow-bold", group: "Automatización e IA" },
  { name: "Power Automate", icon: "ph:lightning-bold", group: "Automatización e IA" },
  { name: "Ollama", icon: "ph:brain-bold", group: "Automatización e IA" },
  { name: "Whisper", icon: "ph:waveform-bold", group: "Automatización e IA" },
  { name: "Whisper-X", icon: "ph:waveform-bold", group: "Automatización e IA" },
  { name: "Codex", icon: "ph:sparkle-bold", group: "Automatización e IA", featured: true },
  { name: "Claude AI", icon: "ph:robot-bold", group: "Automatización e IA", featured: true },
  { name: "Claude Code", icon: "ph:code-block-bold", group: "Automatización e IA", featured: true },
  { name: "Anthropic", icon: "ph:robot-bold", group: "Automatización e IA", featured: true },
  { name: "ChatGPT", icon: "ph:chat-circle-dots-bold", group: "Automatización e IA", featured: true },
  { name: "Gemini", icon: "ph:sparkle-bold", group: "Automatización e IA", featured: true },
  { name: "GPT-OSS", icon: "ph:brain-bold", group: "Automatización e IA" },
  { name: "Gemma / Mistral / DeepSeek", icon: "ph:circles-three-plus-bold", group: "Automatización e IA" },
  { name: "Google Antigravity", icon: "ph:planet-bold", group: "Automatización e IA" },
  { name: "Google Flow", icon: "ph:film-script-bold", group: "Automatización e IA" },
  { name: "Veo 3", icon: "ph:video-camera-bold", group: "Automatización e IA" },
  { name: "Whisk", icon: "ph:magic-wand-bold", group: "Automatización e IA" },
  { name: "NotebookLM", icon: "ph:notebook-bold", group: "Automatización e IA" },
  { name: "Chatwoot", icon: "ph:chat-circle-dots-bold", group: "Integración y operación" },
  { name: "Evolution API", icon: "ph:arrows-left-right-bold", group: "Integración y operación" },
  { name: "Vapi", icon: "ph:phone-call-bold", group: "Integración y operación" },
  { name: "Postman", icon: "ph:paper-plane-tilt-bold", group: "Integración y operación", featured: true },
  { name: "Apidog", icon: "ph:beaker-bold", group: "Integración y operación", featured: true },
  { name: "Bruno", icon: "ph:flask-bold", group: "Integración y operación" },
  { name: "Teams", icon: "ph:users-three-bold", group: "Integración y operación" },
  { name: "Google Workspace", icon: "ph:google-logo-bold", group: "Integración y operación" },
  { name: "Google Drive", icon: "ph:google-logo-bold", group: "Integración y operación" },
  { name: "OneDrive", icon: "ph:cloud-bold", group: "Integración y operación" },
  { name: "Notion", icon: "ph:notebook-bold", group: "Integración y operación" },
  { name: "Microsoft 365", icon: "ph:microsoft-outlook-logo-bold", group: "Integración y operación" },
  { name: "Telegram API", icon: "ph:telegram-logo-bold", group: "Integración y operación" },
  { name: "Anyway / Keos", icon: "ph:chat-circle-dots-bold", group: "Integración y operación" },
  { name: "Denarius", icon: "ph:bank-bold", group: "Integración y operación" },
  { name: "Biometrik", icon: "ph:fingerprint-bold", group: "Integración y operación" },
  { name: "Webhooks / REST APIs", icon: "ph:plugs-connected-bold", group: "Integración y operación" },
  { name: "Docker", icon: "ph:cube-bold", group: "Infraestructura" },
  { name: "Dokploy / Portainer", icon: "ph:cloud-arrow-up-bold", group: "Infraestructura" },
  { name: "Cloudflare", icon: "ph:cloud-bold", group: "Infraestructura" },
  { name: "IIS", icon: "ph:hard-drives-bold", group: "Infraestructura" },
  { name: "Git / GitHub", icon: "ph:git-branch-bold", group: "Infraestructura" },
  { name: "Azure DevOps", icon: "ph:infinity-bold", group: "Infraestructura" },
  { name: "Active Directory", icon: "ph:identification-card-bold", group: "Infraestructura" },
  { name: "GLPI", icon: "ph:ticket-bold", group: "Infraestructura" },
  { name: "FortiAuthenticator", icon: "ph:shield-check-bold", group: "Infraestructura" },
  { name: "Redes CCNA / Hardware", icon: "ph:network-bold", group: "Infraestructura" },
  { name: "SOLID / Scrum / ITIL", icon: "ph:strategy-bold", group: "Infraestructura" },
]

const toolkitGroups = ["Construcción", "Datos y búsqueda", "Automatización e IA", "Integración y operación", "Infraestructura"]

const toolkitLevelMap: Record<string, KnowledgeLevel> = {
  "C#": "Avanzado",
  ".NET / ASP.NET": "Avanzado",
  JavaScript: "Medio",
  TypeScript: "Básico",
  Yarn: "Medio",
  pnpm: "Medio",
  "Vue.js": "Avanzado",
  Nuxt: "Avanzado",
  "Tailwind CSS": "Básico",
  Vuetify: "Avanzado",
  Bootstrap: "Avanzado",
  "Visual Studio": "Avanzado",
  "Visual Studio Professional": "Avanzado",
  "Visual Studio Code": "Medio",
  Cursor: "Medio",
  OpenCode: "Medio",
  "POO / N-Tier": "Avanzado",
  Java: "Medio",
  "C++": "Básico",
  "Visual Basic": "Básico",
  PHP: "Básico",
  "Flutter / Dart / Ionic": "Medio",
  "Figma / Maze": "Básico",
  "SQL Server": "Avanzado",
  PostgreSQL: "Medio",
  "Oracle Database": "Medio",
  Sybase: "Medio",
  MySQL: "Básico",
  Supabase: "Medio",
  Qdrant: "Medio",
  n8n: "Medio",
  "Power Automate": "Básico",
  Ollama: "Medio",
  Whisper: "Medio",
  "Whisper-X": "Medio",
  Codex: "Medio",
  "Claude AI": "Medio",
  "Claude Code": "Medio",
  Anthropic: "Medio",
  ChatGPT: "Avanzado",
  Gemini: "Medio",
  "GPT-OSS": "Avanzado",
  "Gemma / Mistral / DeepSeek": "Medio",
  "Google Antigravity": "Avanzado",
  "Google Flow": "Avanzado",
  "Veo 3": "Avanzado",
  Whisk: "Avanzado",
  NotebookLM: "Medio",
  Chatwoot: "Medio",
  "Evolution API": "Avanzado",
  Vapi: "Medio",
  Postman: "Avanzado",
  Apidog: "Avanzado",
  Bruno: "Avanzado",
  Teams: "Medio",
  "Google Workspace": "Medio",
  "Google Drive": "Medio",
  OneDrive: "Medio",
  Notion: "Medio",
  "Microsoft 365": "Medio",
  "Telegram API": "Avanzado",
  "Anyway / Keos": "Avanzado",
  Denarius: "Avanzado",
  Biometrik: "Avanzado",
  "Webhooks / REST APIs": "Avanzado",
  Docker: "Medio",
  "Dokploy / Portainer": "Medio",
  Cloudflare: "Medio",
  IIS: "Avanzado",
  "Git / GitHub": "Avanzado",
  "Azure DevOps": "Avanzado",
  "Active Directory": "Básico",
  GLPI: "Básico",
  FortiAuthenticator: "Básico",
  "Redes CCNA / Hardware": "Básico",
  "SOLID / Scrum / ITIL": "Medio",
}

const levelClass = (level: KnowledgeLevel) => level.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()

const toolkitLogoMap: Record<string, BrandLogo> = {
  "C#": svglLogos.csharp,
  ".NET / ASP.NET": svglLogos.dotnet,
  JavaScript: svglLogos.javascript,
  TypeScript: svglLogos.typescript,
  Yarn: svglLogos.yarn,
  pnpm: svglLogos.pnpm,
  "Vue.js": svglLogos.vue,
  Nuxt: svglLogos.nuxt,
  "Tailwind CSS": svglLogos.tailwind,
  Vuetify: svglLogos.vuetify,
  Bootstrap: svglLogos.bootstrap,
  "SQL Server": svglLogos.sqlServer,
  PostgreSQL: svglLogos.postgresql,
  Supabase: svglLogos.supabase,
  Qdrant: svglLogos.qdrant,
  Docker: svglLogos.docker,
  n8n: svglLogos.n8n,
  Cursor: svglLogos.cursor,
  OpenCode: svglLogos.opencode,
  Codex: svglLogos.codex,
  "Claude AI": svglLogos.claude,
  "Claude Code": svglLogos.claude,
  Postman: svglLogos.postman,
  Apidog: svglLogos.apidog,
  "Visual Studio": svglLogos.visualStudio,
  "Visual Studio Professional": svglLogos.visualStudio,
  "Visual Studio Code": svglLogos.visualStudioCode,
  Teams: svglLogos.teams,
  Ollama: svglLogos.ollama,
  "Whisper-X": svglLogos.whisperX,
  "Git / GitHub": svglLogos.git,
  Anthropic: svglLogos.anthropic,
  ChatGPT: svglLogos.chatgpt,
  Gemini: svglLogos.gemini,
  "Google Antigravity": svglLogos.antigravity,
  "Google Drive": svglLogos.googleDrive,
  OneDrive: svglLogos.oneDrive,
  Notion: svglLogos.notion,
  Cloudflare: svglLogos.cloudflare,
}

const toolkitDescriptionMap: Record<string, string> = {
  "C#": "Desarrollo de lógica de negocio, servicios backend y aplicaciones empresariales mantenibles.",
  ".NET / ASP.NET": "Construcción de APIs RESTful, integraciones y plataformas transaccionales para producción.",
  JavaScript: "Interactividad, lógica de interfaz e integración web tanto en cliente como en servidor.",
  TypeScript: "Contratos claros y código frontend más seguro para proyectos que necesitan evolucionar.",
  Yarn: "Gestión reproducible de dependencias, scripts y espacios de trabajo en proyectos JavaScript.",
  pnpm: "Instalación eficiente de paquetes y administración de dependencias en proyectos modernos con Nuxt.",
  "Vue.js": "Interfaces reactivas y componentes reutilizables para canales digitales claros y veloces.",
  Nuxt: "Sitios y aplicaciones Vue con renderizado, estructura y experiencia de desarrollo listas para escalar.",
  "Tailwind CSS": "Diseño de interfaces responsivas mediante utilidades y sistemas visuales consistentes.",
  Vuetify: "Componentes completos para construir aplicaciones Vue empresariales con rapidez y coherencia.",
  Bootstrap: "Maquetación responsiva y componentes probados para productos web de entrega ágil.",
  "Visual Studio": "Entorno principal para desarrollar, depurar y mantener soluciones empresariales en .NET.",
  "Visual Studio Professional": "Herramientas profesionales para diagnóstico, pruebas y evolución de soluciones complejas.",
  "Visual Studio Code": "Edición, depuración y trabajo cotidiano con proyectos web, APIs y automatizaciones.",
  Cursor: "Desarrollo asistido por IA para explorar bases de código y acelerar cambios con contexto.",
  OpenCode: "Agente de programación desde terminal para investigar, construir y revisar soluciones.",
  "SQL Server": "Consulta, registro y procesamiento confiable de información financiera y transaccional.",
  PostgreSQL: "Modelado y operación de datos relacionales para productos, servicios y automatizaciones.",
  "Oracle Database": "Procedimientos, funciones, paquetes y consultas PL/SQL en sistemas empresariales.",
  Supabase: "Datos, autenticación y servicios backend para productos que requieren velocidad de entrega.",
  Qdrant: "Búsqueda vectorial y recuperación de contexto para asistentes y experiencias RAG.",
  n8n: "Workflows observables que conectan correos, APIs, datos, alertas y agentes inteligentes.",
  "Power Automate": "Automatización de tareas operativas dentro del ecosistema de Microsoft 365.",
  Ollama: "Ejecución local de modelos de lenguaje para conservar control sobre datos y operación.",
  Whisper: "Transcripción de audio para bots, atención continua y procesamiento automático de solicitudes.",
  "Whisper-X": "Transcripción y alineación de audio para automatizar la lectura y el procesamiento de voz.",
  Codex: "Agente de ingeniería para explorar, implementar, probar y revisar cambios de software.",
  "Claude AI": "Análisis, redacción y razonamiento asistido aplicado a desarrollo y procesos empresariales.",
  "Claude Code": "Asistente de programación para trabajar con proyectos completos desde la terminal.",
  Anthropic: "Modelos y herramientas de IA para razonamiento, análisis y automatización asistida.",
  ChatGPT: "Asistencia generativa para explorar ideas, construir soluciones y acelerar el trabajo técnico.",
  Gemini: "Modelos multimodales de Google para investigación, programación y automatización.",
  "Google Antigravity": "Entorno agentic de Google para coordinar agentes y construir software con contexto.",
  Postman: "Diseño, prueba y documentación de APIs antes de integrarlas o llevarlas a producción.",
  Apidog: "Diseño colaborativo, pruebas y documentación integral del ciclo de vida de una API.",
  Bruno: "Colecciones de API versionables junto al código para pruebas repetibles y transparentes.",
  Denarius: "Integración con Core Bancario para consultas, validaciones y procesamiento transaccional.",
  Biometrik: "Validación de identidad mediante huella dactilar y reconocimiento facial conectados por API.",
  "Webhooks / REST APIs": "Puentes seguros entre sistemas internos, proveedores y plataformas financieras.",
  "Google Drive": "Almacenamiento y colaboración de documentos conectado con procesos y automatizaciones.",
  OneDrive: "Archivos y colaboración dentro del ecosistema Microsoft 365.",
  Notion: "Documentación, conocimiento y coordinación de trabajo para equipos y proyectos.",
  Docker: "Entornos reproducibles para empaquetar, desplegar y operar aplicaciones y servicios.",
  Cloudflare: "Protección, entrega y publicación de aplicaciones mediante servicios de red y edge.",
  IIS: "Publicación, configuración y soporte de aplicaciones empresariales dentro de infraestructura Windows.",
  "Git / GitHub": "Control de versiones, revisión y colaboración para mantener una historia clara del producto.",
  "Azure DevOps": "Repositorios, seguimiento y flujos de entrega para soluciones empresariales.",
}

const toolkitOfficialUrlMap: Record<string, string> = {
  "C#": "https://learn.microsoft.com/dotnet/csharp/",
  ".NET / ASP.NET": "https://dotnet.microsoft.com/",
  JavaScript: "https://developer.mozilla.org/docs/Web/JavaScript",
  TypeScript: "https://www.typescriptlang.org/",
  Yarn: "https://yarnpkg.com/",
  pnpm: "https://pnpm.io/",
  "Vue.js": "https://vuejs.org/",
  Nuxt: "https://nuxt.com/",
  "Tailwind CSS": "https://tailwindcss.com/",
  Vuetify: "https://vuetifyjs.com/",
  Bootstrap: "https://getbootstrap.com/",
  Cursor: "https://cursor.com/",
  OpenCode: "https://opencode.ai/",
  PostgreSQL: "https://www.postgresql.org/",
  Supabase: "https://supabase.com/",
  Qdrant: "https://qdrant.tech/",
  n8n: "https://n8n.io/",
  Ollama: "https://ollama.com/",
  Codex: "https://openai.com/codex/",
  "Claude AI": "https://www.anthropic.com/claude",
  Postman: "https://www.postman.com/",
  Apidog: "https://apidog.com/",
  Docker: "https://www.docker.com/",
}

const toolkitGroupDescription = (tool: Tool) => {
  if (tool.group === "Construcción") return `Uso de ${tool.name} para construir y mantener soluciones claras, compatibles y preparadas para evolucionar.`
  if (tool.group === "Datos y búsqueda") return `Trabajo con ${tool.name} para organizar, consultar y aprovechar información en soluciones empresariales.`
  if (tool.group === "Automatización e IA") return `Aplicación de ${tool.name} en automatización, análisis y experiencias asistidas por inteligencia artificial.`
  if (tool.group === "Integración y operación") return `Integración de ${tool.name} con procesos, APIs y servicios que deben operar de forma coordinada.`
  return `Uso de ${tool.name} para desplegar, proteger, observar y sostener soluciones en producción.`
}

const toolkitWithLogos = toolkit.map((tool) => ({
  ...tool,
  logo: toolkitLogoMap[tool.name],
  level: toolkitLevelMap[tool.name] ?? "Medio",
  description: toolkitDescriptionMap[tool.name] ?? toolkitGroupDescription(tool),
  href: toolkitOfficialUrlMap[tool.name],
}))

const education = [
  { title: "Maestría en Desarrollo de Aplicaciones Web", detail: "Universidad Politécnica Salesiana · mayo de 2022 a mayo de 2023.", icon: "ph:graduation-cap-bold" },
  { title: "Ingeniería de Sistemas", detail: "Universidad Politécnica Salesiana · 2006 a 2012.", icon: "ph:certificate-bold" },
]

const references = [
  { title: "Experiencia verificable", detail: "Ingeniero de Software en Cooperativa Alianza del Valle desde agosto de 2015, Ecuador.", icon: "ph:buildings-bold" },
  { title: "Referencias laborales", detail: "Disponibles a solicitud para cuidar la privacidad de las personas y compartir el contexto correcto.", icon: "ph:users-four-bold" },
]

const interests = [
  { title: "IA local y agentes", detail: "Explorar modelos, herramientas y agentes que trabajen con contexto empresarial sin perder control sobre los datos.", icon: "ph:brain-bold" },
  { title: "Automatización útil", detail: "Convertir tareas repetitivas en procesos observables que liberen tiempo y mejoren la operación.", icon: "ph:flow-arrow-bold" },
  { title: "Sistemas que conectan", detail: "Diseñar puentes seguros entre personas, APIs, datos, identidad y plataformas que antes estaban aisladas.", icon: "ph:plugs-connected-bold" },
]

const copied = ref(false)
const copySummary = async () => {
  const summary = "Ingeniero de Software especializado en sistemas transaccionales, automatización, integraciones empresariales e inteligencia artificial aplicada."
  try {
    await navigator.clipboard.writeText(summary)
    copied.value = true
    window.setTimeout(() => { copied.value = false }, 2200)
  } catch {
    copied.value = false
  }
}
</script>

<template>
  <div>
    <section id="inicio" class="hero" aria-labelledby="intro-title">
      <div class="hero-glow hero-glow--one" aria-hidden="true" />
      <div class="hero-glow hero-glow--two" aria-hidden="true" />
      <div class="container hero-content">
        <div class="hero-copy" data-reveal>
          <p class="eyebrow"><span class="status-dot" aria-hidden="true" /> Ingeniería de software · Sistemas empresariales · IA aplicada</p>
          <h1 id="intro-title">
            <span class="hero-title-line">Conecto sistemas</span>
            <span class="hero-title-line">complejos con decisiones</span>
            <span class="hero-title-line hero-title-accent">más inteligentes.</span>
          </h1>
          <p class="hero-intro">Conecto estrategia, operación y tecnología para alinear equipos y convertir problemas complejos en sistemas, automatizaciones e integraciones que funcionan. Con más de 11 años en el sector financiero y una maestría en Desarrollo de Aplicaciones Web, llevo cada reto desde la idea hasta su evolución en producción.</p>
          <div class="hero-actions">
            <a class="btn-primary" href="#proyectos">Explorar proyectos <Icon name="ph:arrow-down-right-bold" aria-hidden="true" /></a>
            <NuxtLink class="btn-secondary" to="/hoja-de-vida">Ver hoja de vida <Icon name="ph:file-text-bold" aria-hidden="true" /></NuxtLink>
          </div>
          <div class="hero-proof" aria-label="Resumen profesional">
            <div class="proof-item proof-item--cyan"><Icon name="ph:code-bold" aria-hidden="true" /><span><strong>11+</strong>años de experiencia</span></div>
            <div class="proof-item proof-item--sky"><Icon name="ph:map-pin-line-bold" aria-hidden="true" /><span><strong>Ecuador</strong>base profesional</span></div>
            <div class="proof-item proof-item--emerald"><Icon name="ph:circles-four-bold" aria-hidden="true" /><span><strong>360°</strong>visión de punta a punta</span></div>
          </div>
        <div class="hero-visual" aria-label="Retrato y ecosistema tecnológico" data-reveal style="--reveal-delay: 120ms">
        </div>
        </div>

        <div class="hero-visual" aria-label="Retrato y ecosistema tecnológico" data-reveal style="--reveal-delay: 120ms">
          <ThreeBackdrop />
          <div class="hero-blob" aria-hidden="true" />
          <div class="hero-ring hero-ring--outer" aria-hidden="true" />
          <div class="hero-ring hero-ring--inner" aria-hidden="true" />
          <div class="hero-avatar">
            <img class="hero-avatar-image" src="/images/perfil-recorte-v2.png" alt="Retrato profesional del ingeniero de software" loading="eager" fetchpriority="high" />
          </div>

          <div class="hero-brand-orbit" aria-label="Tecnologías principales">
            <span v-for="(brand, index) in heroBrands" :key="brand.name" class="hero-brand-chip" :class="`hero-brand-chip--${index + 1}`" :title="brand.name">
              <img :src="logoFor(brand)" :alt="`${brand.name} logo`" />
            </span>
          </div>

          <div class="hero-float-card hero-float-card--role">
          <div class="hero-float-card hero-float-card--years">
            <strong>11+</strong><span>años creando<br />soluciones reales</span>
          </div>
          <div class="hero-float-card hero-float-card--focus">
            <span class="hero-card-icon hero-card-icon--emerald"><Icon name="ph:sparkle-bold" aria-hidden="true" /></span>
            <span><small>Enfoque</small><strong>Automatización e IA</strong></span>
          </div>
        </div>
      </div>
      </div>
      <div class="hero-wave" aria-hidden="true" />
    </section>

    <section class="hero-tech-carousel" aria-labelledby="technology-carousel-title">
      <div class="container">
        <div class="hero-tech-carousel-heading">
          <p id="technology-carousel-title" class="section-kicker">Tecnologías con las que construyo</p>
          <span>Desarrollo · datos · automatización · IA</span>
        </div>
        <div class="tech-marquee" aria-label="Carrusel de tecnologías">
          <div class="tech-marquee-stack">
            <div v-for="(row, rowIndex) in carouselRows" :key="row.label" class="tech-marquee-row">
              <span class="tech-marquee-label">{{ row.label }}</span>
              <div class="tech-marquee" :aria-label="`Carrusel de ${row.label}`" @wheel="scrollCarousel">
                <div class="tech-marquee-track" :class="{ 'tech-marquee-track--reverse': rowIndex % 2 === 1 }">
                  <a v-for="(brand, index) in carouselLoopFor(row.brands)" :key="`${row.label}-${brand.name}-${index}`" class="tech-marquee-item" :href="brand.href" target="_blank" rel="noreferrer" :aria-label="`Visitar el sitio oficial de ${brand.name}`">
                    <img :src="logoFor(brand)" :alt="`${brand.name} logo`" loading="lazy" />
                    <strong>{{ brand.name }}</strong>
                    <Icon name="ph:arrow-up-right-bold" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <section id="ruta" class="section section-route" aria-labelledby="route-title">
      <div class="container">
        <div class="route-heading" data-reveal>
          <div>
            <p class="section-kicker">Mapa del portafolio</p>
            <h2 id="route-title">Conoce el sistema detrás de <span>cada solución.</span></h2>
          </div>
          <p>Elige una coordenada y recorre el perfil desde la perspectiva que más te interese.</p>
        </div>
        <div class="route-grid">
          <a v-for="(link, index) in sectionLinks" :key="link.href" :href="link.href" class="route-card" data-reveal :style="{ '--reveal-delay': `${index * 45}ms` }">
            <span class="route-card-top"><Icon :name="link.icon" aria-hidden="true" /><strong>{{ link.title }}</strong></span>
            <span>{{ link.text }}</span>
            <Icon class="route-card-arrow" name="ph:arrow-up-right-bold" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>

    <section id="sobre-mi" class="section section-light" aria-labelledby="about-title">
      <div class="container">
        <div class="section-heading"><div><p class="section-kicker">Sobre mí</p><h2 id="about-title">Traduzco problemas de negocio en <span>software que responde.</span></h2></div><p>La mejor solución técnica es la que mejora el trabajo de las personas y sigue funcionando cuando el contexto cambia.</p></div>
        <div class="about-layout" data-reveal>
          <p class="about-lead">Mi trabajo vive en la intersección entre <em>producto, operación y tecnología.</em></p>
          <div class="about-copy"><p>He participado en todo el ciclo: entender el problema, diseñar la arquitectura, construir la experiencia, conectar sistemas, publicar la aplicación y acompañarla en producción.</p><p>Mi especialidad es hacer que sistemas críticos - financieros, de identidad, mensajería y soporte - se comuniquen con seguridad y claridad.</p><div class="about-pills"><span v-for="pill in ['Desarrollo integral', 'Arquitectura API', 'Automatización', 'IA autohospedada', 'Seguridad aplicada']" :key="pill" class="pill"><Icon name="ph:check-circle-bold" aria-hidden="true" />{{ pill }}</span></div></div>
        </div>
        <div class="metric-strip" data-reveal><div v-for="(stat, index) in stats" :key="stat.value" class="metric" :style="{ '--reveal-delay': `${index * 70}ms` }"><strong>{{ stat.value }}</strong><span>{{ stat.label }}</span></div></div>
      </div>
    </section>

    <section id="tecnologias" class="section section-dark" aria-labelledby="toolkit-title">
      <div class="container">
        <div class="technology-heading" data-reveal>
          <div class="technology-heading-copy">
            <p class="section-kicker">Tecnologías y especialidades</p>
            <h2 id="toolkit-title">Tecnologías que <span>conozco.</span></h2>
            <p>No es una lista de moda: son herramientas con las que he diseñado, integrado, desplegado, depurado y mantenido soluciones empresariales.</p>
          </div>
          <div class="toolkit-level-legend" aria-label="Niveles de conocimiento">
            <span><i class="level-dot level-dot--avanzado" /> Avanzado</span>
            <span><i class="level-dot level-dot--medio" /> Medio</span>
            <span><i class="level-dot level-dot--basico" /> Básico</span>
          </div>
        </div>

        <div class="technology-groups">
          <section v-for="(group, groupIndex) in toolkitGroups" :key="group" class="technology-group" :aria-labelledby="`technology-group-${groupIndex}`">
            <div class="technology-group-heading" data-reveal>
              <span>{{ String(groupIndex + 1).padStart(2, '0') }}</span>
              <h3 :id="`technology-group-${groupIndex}`">{{ group }}</h3>
              <small>{{ toolkitWithLogos.filter((item) => item.group === group).length }} herramientas</small>
            </div>
            <div class="technology-card-grid">
              <article v-for="(tool, index) in toolkitWithLogos.filter((item) => item.group === group)" :key="tool.name" class="technology-card" :class="{ 'technology-card--featured': tool.featured }" data-reveal :style="{ '--reveal-delay': `${Math.min(index, 8) * 35}ms` }">
                <div class="technology-card-top">
                  <div class="technology-card-identity">
                    <span class="technology-card-icon">
                      <img v-if="tool.logo" :src="logoFor(tool)" :alt="`${tool.name} logo`" loading="lazy" />
                      <Icon v-else :name="tool.icon" aria-hidden="true" />
                    </span>
                    <h4>{{ tool.name }}</h4>
                  </div>
                  <small class="tool-level" :class="`tool-level--${levelClass(tool.level)}`">{{ tool.level }}</small>
                </div>
                <p>{{ tool.description }}</p>
              </article>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="section section-light" aria-labelledby="focus-title">
      <div class="container">
        <div class="section-heading"><div><p class="section-kicker">Cómo aporto</p><h2 id="focus-title">De la idea a una solución <span>operable.</span></h2></div><p>Una mirada integral: la tecnología tiene que resolver hoy sin convertirse en el problema de mañana.</p></div>
        <div class="focus-showcase">
          <figure class="focus-visual" data-reveal>
            <img src="/images/ecosistema-tecnologico-v1.png" alt="Ilustración tridimensional de un ecosistema conectado de software, datos, seguridad e inteligencia artificial" loading="lazy" />
            <figcaption><span><Icon name="ph:sparkle-bold" aria-hidden="true" /> Ecosistema conectado</span><strong>Datos, identidad, automatización e IA trabajando como una sola plataforma.</strong></figcaption>
          </figure>
          <div class="focus-grid"><article v-for="(area, index) in focusAreas" :key="area.number" class="focus-card" data-reveal :style="{ '--reveal-delay': `${index * 80}ms` }"><div class="focus-card-heading"><Icon :name="area.icon" aria-hidden="true" /><h3>{{ area.title }}</h3></div><p>{{ area.text }}</p></article></div>
        </div>
      </div>
    </section>

    <section id="proyectos" class="section section-dark" aria-labelledby="projects-title">
      <div class="container">
        <div class="section-heading"><div><p class="section-kicker">Proyectos destacados</p><h2 id="projects-title">Problemas reales, <span>impacto medible.</span></h2></div><p>Una selección del tipo de sistemas, integraciones y automatizaciones que he llevado a producción.</p></div>
        <div class="project-bento">
          <article v-for="(project, index) in projects" :key="project.id" class="project-card" data-reveal :style="{ '--reveal-delay': `${Math.min(index, 5) * 55}ms` }">
            <div class="project-card-top"><span class="project-card-icon"><Icon :name="project.icon" aria-hidden="true" /></span><h3 class="project-title">{{ project.title }}</h3></div>
            <p>{{ project.description }}</p>
            <div class="project-tags"><span v-for="tag in project.tags" :key="tag">{{ tag }}</span></div>
          </article>
        </div>
      </div>
    </section>

    <section id="trayectoria" class="section section-light" aria-labelledby="timeline-title">
      <div class="container">
        <div class="section-heading"><div><p class="section-kicker">Trayectoria</p><h2 id="timeline-title">Más de una década <span>aprendiendo en producción.</span></h2></div><p>Experiencia cercana al negocio, al usuario y a la realidad operativa de una institución financiera.</p></div>
        <div class="timeline" data-reveal><article v-for="item in timeline" :key="item.date" class="timeline-item"><span class="timeline-marker" aria-hidden="true" /><div class="timeline-date">{{ item.date }}</div><div class="timeline-content"><h3>{{ item.role }}</h3><h4>{{ item.company }}</h4><p>{{ item.description }}</p><div class="timeline-points"><span v-for="point in item.points" :key="point">{{ point }}</span></div></div></article></div>
      </div>
    </section>

    <section class="section section-light" aria-label="Formación, referencias e intereses">
      <div class="container profile-extras">
        <article id="formacion" class="profile-panel" data-reveal>
          <div class="profile-panel-heading"><span class="section-kicker">Formación</span><Icon name="ph:graduation-cap-bold" aria-hidden="true" /></div>
          <h2>La base para <span>seguir aprendiendo.</span></h2>
          <div class="profile-list">
            <div v-for="item in education" :key="item.title" class="profile-list-item"><Icon :name="item.icon" aria-hidden="true" /><div><h3>{{ item.title }}</h3><p>{{ item.detail }}</p></div></div>
          </div>
        </article>
        <article id="referencias" class="profile-panel profile-panel--accent" data-reveal style="--reveal-delay: 90ms">
          <div class="profile-panel-heading"><span class="section-kicker">Referencias</span><Icon name="ph:seal-check-bold" aria-hidden="true" /></div>
          <h2>Confianza construida <span>en producción.</span></h2>
          <div class="profile-list">
            <div v-for="item in references" :key="item.title" class="profile-list-item"><Icon :name="item.icon" aria-hidden="true" /><div><h3>{{ item.title }}</h3><p>{{ item.detail }}</p></div></div>
          </div>
        </article>
        <article id="intereses" class="profile-panel" data-reveal style="--reveal-delay: 180ms">
          <div class="profile-panel-heading"><span class="section-kicker">Intereses</span><Icon name="ph:compass-tool-bold" aria-hidden="true" /></div>
          <h2>Lo que me mueve a <span>seguir construyendo.</span></h2>
          <div class="profile-list">
            <div v-for="item in interests" :key="item.title" class="profile-list-item"><Icon :name="item.icon" aria-hidden="true" /><div><h3>{{ item.title }}</h3><p>{{ item.detail }}</p></div></div>
          </div>
        </article>
      </div>
    </section>

    <section id="contacto" class="contact-section" aria-labelledby="contact-title">
      <div class="container contact-box" data-reveal>
        <div>
          <p class="section-kicker">Contacto</p>
          <h2 id="contact-title">¿Qué sistema podemos hacer <em>más inteligente?</em></h2>
          <p class="contact-copy">Si el reto cruza software, operación, integración o IA puedo ayudarte a aterrizar el problema, identificar el camino y construir una solución que se pueda sostener.</p>
        </div>
        <div class="contact-action">
          <div class="contact-details" aria-label="Datos de contacto">
            <span class="contact-label">Correo profesional</span>
            <a class="contact-link" href="mailto:afyambaa@outlook.com">afyambaa@outlook.com <Icon name="ph:arrow-up-right-bold" aria-hidden="true" /></a>
            <span class="contact-label">Ubicación</span>
            <span class="contact-value">Quito, Ecuador · disponible para proyectos de software, automatización e IA.</span>
          </div>
          <div class="contact-buttons">
            <a class="email-button" href="mailto:afyambaa@outlook.com" aria-label="Enviar correo profesional" title="Enviar correo profesional"><img class="contact-brand-icon" :src="svglLogos.outlook" alt="" /></a>
            <a class="contact-social-button contact-whatsapp-button" href="https://wa.me/593958888872?text=Hola%20Alex%2C%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20conversar%20contigo." target="_blank" rel="noopener noreferrer" aria-label="Contactar por WhatsApp" title="Contactar por WhatsApp"><img class="contact-brand-icon" :src="svglLogos.whatsapp" alt="" /></a>
            <a class="contact-social-button" href="https://www.linkedin.com/in/alex-yamba-69913a187/" target="_blank" rel="noreferrer" aria-label="Abrir perfil de LinkedIn" title="Abrir perfil de LinkedIn"><img class="contact-brand-icon" :src="svglLogos.linkedin" alt="" /></a>
          </div>
          <button class="copy-button" type="button" @click="copySummary"><Icon :name="copied ? 'ph:check-bold' : 'ph:copy-bold'" aria-hidden="true" />{{ copied ? 'Resumen copiado' : 'Copiar mi resumen' }}</button>
          <span class="copy-status" aria-live="polite">{{ copied ? 'Listo para compartir.' : 'Una síntesis de mi perfil en tu portapapeles.' }}</span>
        </div>
      </div>
    </section>
  </div>
</template>
