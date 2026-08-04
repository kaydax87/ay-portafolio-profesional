<script setup lang="ts">
useHead({
  title: "Ingeniería de software | Portafolio profesional",
  meta: [
    {
      name: "description",
      content: "Portafolio profesional de un ingeniero de software especializado en sistemas transaccionales, automatización, integraciones e inteligencia artificial aplicada.",
    },
  ],
})

type Skill = { name: string; description: string; group: string; icon: string }

const stats = [
  { value: "11+", label: "años construyendo software" },
  { value: "360°", label: "visión de producto y operación" },
  { value: "24/7", label: "automatización y monitoreo" },
  { value: "1", label: "obsesión: simplificar lo complejo" },
]

const skillFilters = ["Todos", "Full stack", "Automatización e IA", "Integraciones", "Infraestructura"]
const activeSkillFilter = ref("Todos")

const skills: Skill[] = [
  { name: "C# + .NET", description: "APIs RESTful, servicios backend y reglas de negocio para entornos empresariales.", group: "Full stack", icon: "ph:brackets-curly-bold" },
  { name: "Vue + Nuxt", description: "Interfaces SPA, sitios corporativos y canales digitales responsivos.", group: "Full stack", icon: "ph:browser-bold" },
  { name: "TypeScript", description: "Arquitecturas frontend mantenibles y contratos claros entre capas.", group: "Full stack", icon: "ph:code-bold" },
  { name: "SQL Server", description: "Consulta, registro y procesamiento de información financiera.", group: "Full stack", icon: "ph:database-bold" },
  { name: "n8n + Power Automate", description: "Workflows operativos que reducen tareas repetitivas y tiempos de respuesta.", group: "Automatización e IA", icon: "ph:flow-arrow-bold" },
  { name: "Ollama + LLMs", description: "Modelos locales con Gemma, Mistral, DeepSeek y GPT-OSS.", group: "Automatización e IA", icon: "ph:brain-bold" },
  { name: "Agentes inteligentes", description: "Lectura, interpretación y acción sobre correos, datos y solicitudes.", group: "Automatización e IA", icon: "ph:robot-bold" },
  { name: "Whisper + bots", description: "Transcripción de audio y atención continua conectada a sistemas empresariales.", group: "Automatización e IA", icon: "ph:microphone-stage-bold" },
  { name: "APIs + Webhooks", description: "Integraciones entre sistemas internos, proveedores y plataformas financieras.", group: "Integraciones", icon: "ph:plugs-connected-bold" },
  { name: "Core Bancario", description: "Endpoints Denarius para consulta, validación y procesamiento transaccional.", group: "Integraciones", icon: "ph:bank-bold" },
  { name: "Identidad + biometría", description: "Active Directory, huella dactilar y reconocimiento facial.", group: "Integraciones", icon: "ph:fingerprint-bold" },
  { name: "Anyway + Keos", description: "Mensajería corporativa, notificaciones y coordinación con proveedores externos.", group: "Integraciones", icon: "ph:chat-circle-dots-bold" },
  { name: "Docker", description: "Entornos reproducibles para desplegar aplicaciones y servicios.", group: "Infraestructura", icon: "ph:cube-bold" },
  { name: "IIS + Linux", description: "Administración y publicación de aplicaciones en infraestructura híbrida.", group: "Infraestructura", icon: "ph:hard-drives-bold" },
  { name: "Seguridad aplicada", description: "SSL, Mutual TLS, JWT, proxies inversos y prevención de phishing.", group: "Infraestructura", icon: "ph:shield-check-bold" },
  { name: "Git + DevOps", description: "Flujos de código con GitHub, Azure DevOps y Team Foundation Server.", group: "Infraestructura", icon: "ph:git-branch-bold" },
]

const filteredSkills = computed(() => activeSkillFilter.value === "Todos" ? skills : skills.filter((skill) => skill.group === activeSkillFilter.value))

const focusAreas = [
  { number: "01", title: "Sistemas transaccionales", text: "Experiencias financieras donde cada validación, regla y respuesta importa.", icon: "ph:arrows-clockwise-bold" },
  { number: "02", title: "Automatización inteligente", text: "Workflows y agentes que convierten operaciones manuales en flujos observables.", icon: "ph:sparkle-bold" },
  { number: "03", title: "Integraciones seguras", text: "Conexiones confiables entre Core, APIs, biometría, identidad y proveedores.", icon: "ph:plugs-connected-bold" },
  { number: "04", title: "Infraestructura útil", text: "Publicar, proteger y monitorear software para que el equipo pueda confiar en él.", icon: "ph:activity-bold" },
]

const projects = [
  { id: "credit", index: "01", title: "Sistema de crédito digital", description: "Solución integral para gestionar crédito digital: interfaces web y móviles, reglas de negocio, validaciones, consumo de APIs e integración con servicios financieros.", tags: ["Web + móvil", "Reglas de negocio", "APIs", "Fintech"] },
  { id: "core", index: "02", title: "Integración con Core Bancario Denarius", description: "APIs y endpoints para comunicar aplicaciones empresariales con el Core Bancario, facilitando consultas, validaciones y procesamiento de información transaccional.", tags: ["ASP.NET", ".NET Core", "REST", "Denarius"] },
  { id: "mail", index: "03", title: "Automatización inteligente de correos", description: "Workflows con n8n y agentes de IA para detectar, leer, interpretar y procesar correos, generar notificaciones y ejecutar acciones automáticas.", tags: ["n8n", "Agentes IA", "Telegram", "Webhooks"] },
  { id: "local-ai", index: "04", title: "Plataforma de IA autohospedada", description: "Infraestructura local de modelos de lenguaje con Ollama para automatización, análisis de información y protección de datos corporativos.", tags: ["Ollama", "Gemma", "Mistral", "DeepSeek"] },
  { id: "identity", index: "05", title: "Validación biométrica de identidad", description: "Integración de huella dactilar y reconocimiento facial mediante APIs y scripts de Biometrik para fortalecer procesos transaccionales.", tags: ["Biometrik", "Identidad", "Huella", "Face ID"] },
  { id: "glpi", index: "06", title: "Gestión centralizada de servicios TI", description: "Implementación de GLPI para administrar tickets de soporte, activos tecnológicos, contratos y procesos de atención interna.", tags: ["GLPI", "Soporte", "Activos", "Procesos"] },
]

const openProject = ref("credit")
const toggleProject = (id: string) => { openProject.value = openProject.value === id ? "" : id }

const timeline = [
  { date: "AGOSTO 2015 - ACTUALIDAD", role: "Ingeniero de Software", company: "Cooperativa Alianza del Valle · Ecuador", description: "Análisis, desarrollo, integración, automatización, implementación y mantenimiento de soluciones tecnológicas para procesos internos y canales digitales.", points: ["Full stack", "Crédito digital", "Automatización", "APIs empresariales"] },
]

const toolkit = [
  { name: "C#", icon: "ph:brackets-curly-bold" },
  { name: ".NET / ASP.NET", icon: "ph:terminal-window-bold" },
  { name: "JavaScript", icon: "ph:file-js-bold" },
  { name: "TypeScript", icon: "ph:code-bold" },
  { name: "Vue.js", icon: "ph:browser-bold" },
  { name: "Nuxt", icon: "ph:stack-bold" },
  { name: "SQL Server", icon: "ph:database-bold" },
  { name: "Docker", icon: "ph:cube-bold" },
  { name: "n8n", icon: "ph:flow-arrow-bold" },
  { name: "Power Automate", icon: "ph:lightning-bold" },
  { name: "Ollama", icon: "ph:brain-bold" },
  { name: "Whisper", icon: "ph:waveform-bold" },
  { name: "Chatwoot", icon: "ph:chat-circle-dots-bold" },
  { name: "Evolution API", icon: "ph:arrows-left-right-bold" },
  { name: "Vapi", icon: "ph:phone-call-bold" },
  { name: "GLPI", icon: "ph:ticket-bold" },
  { name: "IIS", icon: "ph:hard-drives-bold" },
  { name: "Git / GitHub", icon: "ph:git-branch-bold" },
  { name: "Azure DevOps", icon: "ph:infinity-bold" },
  { name: "Active Directory", icon: "ph:identification-card-bold" },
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
      <div class="hero-grid" aria-hidden="true" />
      <div class="container hero-content">
        <div>
          <p class="eyebrow">Ingeniería de software · IA aplicada</p>
          <h1 id="intro-title">Conecto sistemas complejos con decisiones <span>más inteligentes.</span></h1>
          <p class="hero-intro">Ingeniero de Sistemas con maestría en Desarrollo de Aplicaciones Web y más de 11 años de experiencia creando software para el sector financiero, automatizando operaciones e integrando lo que otros sistemas no logran hablar.</p>
          <div class="hero-actions">
            <a class="btn-primary" href="#proyectos">Explorar proyectos <Icon name="ph:arrow-down-right-bold" aria-hidden="true" /></a>
            <a class="btn-secondary" href="#contacto">Conversemos <Icon name="ph:arrow-up-right-bold" aria-hidden="true" /></a>
          </div>
          <div class="hero-proof" aria-label="Resumen profesional">
            <div class="proof-item"><span class="status-dot" aria-hidden="true" /><span><strong>11+</strong>años de experiencia</span></div>
            <div class="proof-item"><Icon name="ph:map-pin-line-bold" aria-hidden="true" /><span><strong>EC</strong>base en Ecuador</span></div>
            <div class="proof-item"><Icon name="ph:circles-four-bold" aria-hidden="true" /><span><strong>360°</strong>visión de punta a punta</span></div>
          </div>
        </div>

        <div class="hero-console" aria-label="Resumen visual de capacidades">
          <div class="console-top"><div class="console-dots" aria-hidden="true"><i /><i /><i /></div><span class="console-path">portafolio.sistema / señales</span></div>
          <div class="console-body">
            <p class="console-label">// perfil profesional</p>
            <p class="console-title">software con <em>contexto</em>, no solo código.</p>
            <div class="console-stack">
              <div class="console-row"><span>eje_01</span><strong>Transaccional</strong><span class="row-value">+11a</span></div>
              <div class="console-row"><span>eje_02</span><strong>Automatización</strong><span class="row-value">n8n</span></div>
              <div class="console-row"><span>eje_03</span><strong>Inteligencia artificial</strong><span class="row-value">local</span></div>
              <div class="console-row"><span>eje_04</span><strong>Integraciones</strong><span class="row-value">API</span></div>
            </div>
            <div class="console-foot"><span>estado: operativo</span><span>● construyendo lo siguiente</span></div>
          </div>
        </div>
      </div>
    </section>

    <section id="sobre-mi" class="section" aria-labelledby="about-title">
      <div class="container">
        <div class="section-heading"><div><p class="section-kicker">01 · sobre mí</p><h2 id="about-title">Traduzco problemas de negocio en <span>software que responde.</span></h2></div><p>La mejor solución técnica es la que mejora el trabajo de las personas y sigue funcionando cuando el contexto cambia.</p></div>
        <div class="about-layout">
          <p class="about-lead">Mi trabajo vive en la intersección entre <em>producto, operación y tecnología.</em></p>
          <div class="about-copy"><p>He participado en todo el ciclo: entender el problema, diseñar la arquitectura, construir la experiencia, conectar sistemas, publicar la aplicación y acompañarla en producción.</p><p>Mi especialidad es hacer que sistemas críticos - financieros, de identidad, mensajería y soporte - se comuniquen con seguridad y claridad.</p><div class="about-pills"><span v-for="pill in ['Full stack', 'Arquitectura API', 'Automatización', 'IA autohospedada', 'Seguridad aplicada']" :key="pill" class="pill"><Icon name="ph:check-circle-bold" aria-hidden="true" />{{ pill }}</span></div></div>
        </div>
        <div class="metric-strip"><div v-for="stat in stats" :key="stat.value" class="metric"><strong>{{ stat.value }}</strong><span>{{ stat.label }}</span></div></div>
      </div>
    </section>

    <section id="especialidades" class="section section-alt" aria-labelledby="skills-title">
      <div class="container">
        <div class="section-heading"><div><p class="section-kicker">02 · especialidades</p><h2 id="skills-title">Una caja de herramientas para <span>mover sistemas.</span></h2></div><p>Conocimiento aplicado en las capas que hacen que una plataforma empresarial sea útil, segura y mantenible.</p></div>
        <div class="expertise-wrap">
          <div class="filter-list" role="tablist" aria-label="Filtrar especialidades">
            <button v-for="filter in skillFilters" :key="filter" type="button" class="filter-btn" :class="{ 'is-active': activeSkillFilter === filter }" role="tab" :aria-selected="activeSkillFilter === filter" @click="activeSkillFilter = filter"><span>{{ filter }}</span><small>{{ filter === 'Todos' ? skills.length : skills.filter((skill) => skill.group === filter).length }}</small></button>
          </div>
          <div class="skill-grid"><article v-for="skill in filteredSkills" :key="skill.name" class="skill-card"><span class="skill-icon"><Icon :name="skill.icon" aria-hidden="true" /></span><h3>{{ skill.name }}</h3><p>{{ skill.description }}</p></article></div>
        </div>
      </div>
    </section>

    <section class="section section-dark" aria-labelledby="focus-title">
      <div class="container">
        <div class="section-heading"><div><p class="section-kicker">03 · cómo aporto</p><h2 id="focus-title">De la idea a una solución <span>operable.</span></h2></div><p>Una mirada integral: la tecnología tiene que resolver hoy sin convertirse en el problema de mañana.</p></div>
        <div class="focus-grid"><article v-for="area in focusAreas" :key="area.number" class="focus-card"><span class="focus-number">{{ area.number }}</span><Icon :name="area.icon" aria-hidden="true" /><h3>{{ area.title }}</h3><p>{{ area.text }}</p></article></div>
      </div>
    </section>

    <section id="proyectos" class="section section-dark" aria-labelledby="projects-title">
      <div class="container">
        <div class="section-heading"><div><p class="section-kicker">04 · proyectos destacados</p><h2 id="projects-title">Problemas reales, <span>impacto medible.</span></h2></div><p>Una selección del tipo de sistemas, integraciones y automatizaciones que he llevado a producción.</p></div>
        <div class="project-list">
          <article v-for="project in projects" :key="project.id" class="project-item">
            <button class="project-toggle" type="button" :aria-expanded="openProject === project.id" @click="toggleProject(project.id)"><span class="project-index">{{ project.index }}</span><span class="project-title">{{ project.title }}</span><Icon name="ph:plus-bold" aria-hidden="true" /></button>
            <div v-if="openProject === project.id" class="project-detail"><p>{{ project.description }}</p><div class="project-tags"><span v-for="tag in project.tags" :key="tag">{{ tag }}</span></div></div>
          </article>
        </div>
      </div>
    </section>

    <section id="trayectoria" class="section" aria-labelledby="timeline-title">
      <div class="container">
        <div class="section-heading"><div><p class="section-kicker">05 · trayectoria</p><h2 id="timeline-title">Más de una década <span>aprendiendo en producción.</span></h2></div><p>Experiencia cercana al negocio, al usuario y a la realidad operativa de una institución financiera.</p></div>
        <div class="timeline"><article v-for="item in timeline" :key="item.date" class="timeline-item"><span class="timeline-marker" aria-hidden="true" /><div class="timeline-date">{{ item.date }}</div><div class="timeline-content"><h3>{{ item.role }}</h3><h4>{{ item.company }}</h4><p>{{ item.description }}</p><div class="timeline-points"><span v-for="point in item.points" :key="point">{{ point }}</span></div></div></article></div>
      </div>
    </section>

    <section class="section section-dark" aria-labelledby="toolkit-title">
      <div class="container toolkit-layout"><div class="toolkit-copy"><p class="section-kicker">06 · tecnologías</p><h2 id="toolkit-title">Tecnologías que <span>conozco de verdad.</span></h2><p>No es una lista de moda: son herramientas con las que he diseñado, integrado, desplegado, depurado y mantenido soluciones empresariales.</p><span class="toolkit-note"><Icon name="ph:arrow-down-right-bold" aria-hidden="true" /> Explora el contexto de cada una en las especialidades</span></div><div class="toolkit-grid"><span v-for="tool in toolkit" :key="tool.name" class="tool-chip"><Icon :name="tool.icon" aria-hidden="true" />{{ tool.name }}</span></div></div>
    </section>

    <section id="contacto" class="contact-section" aria-labelledby="contact-title">
      <div class="container contact-box">
        <div>
          <p class="section-kicker">07 · contacto</p>
          <h2 id="contact-title">¿Qué sistema podemos hacer <em>más inteligente?</em></h2>
          <p class="contact-copy">Si el reto cruza software, operación, integración o IA, conversemos. Puedo ayudarte a aterrizar el problema, identificar el camino y construir una solución que se pueda sostener.</p>
        </div>
        <div class="contact-action">
          <div class="contact-details" aria-label="Datos de contacto">
            <span class="contact-label">Correo profesional</span>
            <a class="contact-link" href="mailto:afyambaa@outlook.com">afyambaa@outlook.com <Icon name="ph:arrow-up-right-bold" aria-hidden="true" /></a>
            <span class="contact-label">Ubicación</span>
            <span class="contact-value">Ecuador · disponible para proyectos de software, automatización e IA.</span>
          </div>
          <a class="email-button" href="mailto:afyambaa@outlook.com"><Icon name="ph:envelope-simple-bold" aria-hidden="true" /> Escribir por correo</a>
          <button class="copy-button" type="button" @click="copySummary"><Icon :name="copied ? 'ph:check-bold' : 'ph:copy-bold'" aria-hidden="true" />{{ copied ? 'Resumen copiado' : 'Copiar mi resumen' }}</button>
          <span class="copy-status" aria-live="polite">{{ copied ? 'Listo para compartir.' : 'Una síntesis de mi perfil en tu portapapeles.' }}</span>
        </div>
      </div>
    </section>
  </div>
</template>
