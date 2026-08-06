import { createError, defineEventHandler, readBody } from "h3"

const n8nChatWebhook = "https://n8n-app.transformaia.com/webhook/020cab6d-c1b5-4573-ac16-07ae1e5e3453/chat"

export default defineEventHandler(async (event) => {
  const body = await readBody<Record<string, unknown>>(event)
  const chatInput = typeof body?.chatInput === "string" ? body.chatInput.trim() : ""
  const sessionId = typeof body?.sessionId === "string" ? body.sessionId : ""

  if (!chatInput) {
    throw createError({ statusCode: 400, statusMessage: "La pregunta es obligatoria." })
  }

  try {
    return await $fetch(n8nChatWebhook, {
      method: "POST",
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
      statusMessage: "El asistente profesional no está disponible en este momento.",
    })
  }
})
