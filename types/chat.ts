import { ChatMessage, LLMID } from "."

// Chat configuration / settings
export interface ChatSettings {
  model: LLMID
  prompt: string
  temperature: number
  contextLength: number
  includeProfileContext: boolean
  includeWorkspaceInstructions: boolean
  embeddingsProvider: "openai" | "local"
}

// Payload for sending chat data to API (frontend only)
export interface ChatPayload {
  chatSettings: ChatSettings
  workspaceInstructions: string
  chatMessages: ChatMessage[]
  assistant?: {
    id: string
    name: string
    description?: string
  } | null
  messageFileItems?: string[] // just IDs/URLs handled on frontend
  chatFileItems?: string[]    // just IDs/URLs handled on frontend
}

// API payload (frontend only, no DB)
export interface ChatAPIPayload {
  chatSettings: ChatSettings
  messages: ChatMessage[]
}
