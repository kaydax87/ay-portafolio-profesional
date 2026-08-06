import { createError, defineEventHandler, getMethod, getRequestIP, readBody, setHeader } from "h3"

const MAX_MESSAGE_LENGTH = 2_000
const MAX_SESSION_LENGTH = 120
const RATE_LIMIT = 20
const RATE_WINDOW_MS = 60_000

type RateLimitEntry = { count: number; resetAt: number }

// Best-effort per-process protection. Keep the durable limit at the edge/Dokploy too
// if the application is later scaled to multiple instances.
const rateLimitStore = new Map<string, RateLimitEntry>()

const getClientKey = (event: Parameters<typeof defineEventHandler>[0]) => {
  return getRequestIP(event as any, { xForwardedFor: true }) || "unknown"
}

const checkRateLimit = (clientKey: string) => {
  const now = Date.now()
  const current = rateLimitStore.get(clientKey)

  if (!current || current.resetAt <= now) {
    rateLimitStore.set(clientKey, { count: 1, resetAt: now + RATE_WINDOW_MS })
    return null
  }

  current.count += 1
  if (current.count > RATE_LIMIT) {
    return Math.max(1, Math.ceil((current.resetAt - now) / 1_000))
  }

  return null
}

export default defineEventHandler(async (event) => {
  if (getMethod(event) !== "POST") {
    throw createError({ statusCode: 405, statusMessage: "Metodo no permitido." })
  }

  const retryAfter = checkRateLimit(getClientKey(event))
  if (retryAfter) {
    setHeader(event, "Retry-After", String(retryAfter))
    throw createError({ statusCode: 429, statusMessage: "Has enviado muchas consultas. Intentalo en un momento." })
  }

  const config = useRuntimeConfig(event)
  const n8nChatWebhook = String(config.n8nChatWebhookUrl || "").trim()
  const n8nChatBasicUser = String(config.n8nChatBasicUser || "").trim()
  const n8nChatBasicPassword = String(config.n8nChatBasicPassword || "").trim()
  const n8nChatToken = String(config.n8nChatToken || "").trim()
  const hasBasicAuth = Boolean(n8nChatBasicUser && n8nChatBasicPassword)
  const hasHeaderAuth = Boolean(n8nChatToken)

  // In production, fail closed if the upstream authentication secret was not configured.
  if (process.env.NODE_ENV === "production" && !hasBasicAuth && !hasHeaderAuth) {
    throw createError({ statusCode: 503, statusMessage: "El asistente profesional no esta configurado." })
  }

  if (!n8nChatWebhook) {
    throw createError({ statusCode: 503, statusMessage: "El asistente profesional no esta disponible." })
  }

  const body = await readBody<Record<string, unknown>>(event)
  const chatInput = typeof body?.chatInput === "string" ? body.chatInput.trim() : ""
  const sessionId = typeof body?.sessionId === "string" ? body.sessionId : ""

  if (!chatInput) {
    throw createError({ statusCode: 400, statusMessage: "La pregunta es obligatoria." })
  }

  if (chatInput.length > MAX_MESSAGE_LENGTH) {
    throw createError({ statusCode: 413, statusMessage: "La pregunta es demasiado larga." })
  }

  if (sessionId.length > MAX_SESSION_LENGTH) {
    throw createError({ statusCode: 400, statusMessage: "La sesion no es valida." })
  }

  if (body?.action !== undefined && body.action !== "sendMessage") {
    throw createError({ statusCode: 400, statusMessage: "La accion no es valida." })
  }

  const upstreamHeaders = hasBasicAuth
    ? { Authorization: `Basic ${Buffer.from(`${n8nChatBasicUser}:${n8nChatBasicPassword}`).toString("base64")}` }
    : hasHeaderAuth
      ? { "X-Portfolio-Chat-Token": n8nChatToken }
      : undefined

  try {
    return await $fetch(n8nChatWebhook, {
      method: "POST",
      headers: upstreamHeaders,
      body: {
        action: "sendMessage",
        sessionId,
        chatInput,
      },
    })
  } catch (error: any) {
    const upstreamStatus = Number(error?.response?.status ?? error?.statusCode)
    const statusCode = upstreamStatus >= 400 && upstreamStatus < 600 ? upstreamStatus : 502

    throw createError({
      statusCode,
      statusMessage: "El asistente profesional no esta disponible en este momento.",
    })
  }
})
