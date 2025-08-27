// buildPrompt.ts
import { ChatPayload, ChatMessage, MessageImage } from "@/types"
import { encode } from "gpt-tokenizer"
import { getBase64FromDataURL, getMediaTypeFromDataURL } from "@/lib/utils"

// ----------------- Types -----------------
export interface LocalMessage {
  id: string
  role: "system" | "user" | "assistant"
  content: string
  imagePaths?: string[]
  model?: string
  sequence?: number
}

export interface LocalAssistant {
  id: string
  name: string
}

export interface LocalFileItem {
  id: string
  content: string
}

// ----------------- Build prompt -----------------
const buildBasePrompt = (
  prompt: string,
  profileContext: string,
  assistant: LocalAssistant | null
) => {
  let fullPrompt = ""

  if (assistant) {
    fullPrompt += `<INJECT ROLE>\nYou are not an AI. You are ${assistant.name}.\n</INJECT ROLE>\n\n`
  }

  // Use a stable date string to avoid locale/timezone hydration mismatches
  const today = new Date()
  const yyyy = today.getUTCFullYear()
  const mm = String(today.getUTCMonth() + 1).padStart(2, "0")
  const dd = String(today.getUTCDate()).padStart(2, "0")
  fullPrompt += `Today is ${yyyy}-${mm}-${dd}.\n\n`

  if (profileContext) {
    fullPrompt += `User Info:\n${profileContext}\n\n`
  }

  fullPrompt += `User Instructions:\n${prompt}`

  return fullPrompt
}

// ----------------- Build final messages -----------------
export async function buildFinalMessages(
  payload: ChatPayload,
  profileContext: string,
  chatImages: MessageImage[]
): Promise<LocalMessage[]> {
  const { chatSettings, chatMessages, assistant, messageFileItems, chatFileItems } = payload

  const BUILT_PROMPT = buildBasePrompt(
    chatSettings.prompt,
    chatSettings.includeProfileContext ? profileContext : "",
    assistant || null
  )

  const CHUNK_SIZE = chatSettings.contextLength
  const PROMPT_TOKENS = encode(chatSettings.prompt).length
  let remainingTokens = CHUNK_SIZE - PROMPT_TOKENS

  // Process messages and attach retrieval from next message file items
  const processedChatMessages: ChatMessage[] = chatMessages.map((msg, index) => {
    const nextMsg = chatMessages[index + 1]
    if (!nextMsg || !nextMsg.fileItems?.length) return msg

    const files: LocalFileItem[] = nextMsg.fileItems
      .map((id, i) => id ? { id, content: chatFileItems?.[i] || "" } : undefined)
      .filter(Boolean) as LocalFileItem[]

    if (!files.length) return msg

    return { ...msg, content: `${msg.content}\n\n${buildRetrievalText(files)}` }
  })

  // Convert messages to LocalMessage while limiting tokens
  let finalMessages: LocalMessage[] = []
  for (let i = processedChatMessages.length - 1; i >= 0; i--) {
    const msg = processedChatMessages[i]
    const messageTokens = encode(msg.content).length
    if (messageTokens <= remainingTokens) {
      remainingTokens -= messageTokens
      finalMessages.unshift({
        id: msg.id,
        role: msg.role,
        content: msg.content
      })
    } else {
      break
    }
  }

  // Add system prompt first
  finalMessages.unshift({
    id: "system-0",
    role: "system",
    content: BUILT_PROMPT,
    model: chatSettings.model,
    sequence: 0
  })

  // Attach image content
  finalMessages = finalMessages.map(msg => {
    let content: any = msg.content
    if ((msg as any).imagePaths?.length) {
      content = [
        { type: "text", text: msg.content },
        ...(msg as any).imagePaths.map((path: string) => {
          const img = chatImages.find(ci => ci.path === path)
          const url = img?.base64 || path
          return { type: "image_url", image_url: { url } }
        })
      ]
    }
    return { ...msg, content }
  })

  // Add messageFileItems retrieval if present
  if (messageFileItems?.length) {
    const files: LocalFileItem[] = messageFileItems.map(id => ({ id, content: "" }))
    const retrievalText = buildRetrievalText(files)
    finalMessages[finalMessages.length - 1].content += `\n\n${retrievalText}`
  }

  return finalMessages
}

// ----------------- Helpers -----------------
function buildRetrievalText(fileItems: LocalFileItem[]): string {
  const sources = fileItems.map(f => `<BEGIN SOURCE>\n${f.content}\n</END SOURCE>`).join("\n\n")
  return `You may use the following sources if needed to answer the user's question. If you don't know the answer, say "I don't know."\n\n${sources}`
}

function adaptSingleMessageForGoogleGemini(message: any) {
  const rawParts = Array.isArray(message.content) ? message.content : [{ type: "text", text: message.content }]
  const adaptedParts = rawParts.map((part: any) => {
    if (part.type === "text") return { text: part.text }
    if (part.type === "image_url") return {
      inlineData: {
        data: getBase64FromDataURL(part.image_url.url),
        mimeType: getMediaTypeFromDataURL(part.image_url.url)
      }
    }
    return part
  })

  const role: "user" | "model" = ["user", "system"].includes(message.role) ? "user" : "model"
  return { role, parts: adaptedParts }
}

function adaptMessagesForGeminiVision(messages: any[]): { role: "user" | "model"; parts: any }[] {
  const basePrompt = messages[0].parts[0].text
  const baseRole = messages[0].role as "user" | "model"
  const lastParts = messages[messages.length - 1].parts
  return [{
    role: "user",
    parts: [`${baseRole}:\n${basePrompt}\n\nuser:\n${lastParts[0].text}\n\n`, lastParts.slice(1)]
  }]
}

export async function adaptMessagesForGoogleGemini(payload: ChatPayload, messages: any[]) {
  let geminiMessages = messages.map(adaptSingleMessageForGoogleGemini)
  if (payload.chatSettings.model === "gemini-pro-vision") {
    geminiMessages = adaptMessagesForGeminiVision(geminiMessages)
  }
  return geminiMessages
}
