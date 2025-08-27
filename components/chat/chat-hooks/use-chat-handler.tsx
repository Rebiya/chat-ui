"use client"

import { buildFinalMessages, adaptMessagesForGoogleGemini } from "@/lib/build-prompt"
import { ChatMessage, ChatPayload, ChatSettings, LLM } from "@/types"
import { useChatbotUIContext } from "@/context/context"
import React, { useRef } from "react"
import { toast } from "sonner"
import { v4 as uuidv4 } from "uuid"

// ----------------- Validate settings -----------------
export const validateChatSettings = (
  chatSettings: ChatSettings | null,
  modelData: LLM | undefined,
  messageContent: string
) => {
  if (!chatSettings) throw new Error("Chat settings not found")
  if (!modelData) throw new Error("Model not found")
  if (!messageContent) throw new Error("Message content not found")
}

// ----------------- Create temp messages -----------------
export const createTempMessages = (
  messageContent: string,
  chatMessages: ChatMessage[],
  chatSettings: ChatSettings,
  b64Images: string[],
  isRegeneration: boolean,
  setChatMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>,
  selectedAssistant: { id: string; name: string } | null
) => {
  const tempUserChatMessage: ChatMessage = {
    id: uuidv4(),
    role: "user",
    content: messageContent,
    fileItems: [],
    createdAt: new Date()
  }

  const tempAssistantChatMessage: ChatMessage = {
    id: uuidv4(),
    role: "assistant",
    content: "",
    fileItems: [],
    createdAt: new Date()
  }

  let newMessages: ChatMessage[] = []

  if (isRegeneration) {
    const lastIndex = chatMessages.length - 1
    chatMessages[lastIndex].content = ""
    newMessages = [...chatMessages]
  } else {
    newMessages = [...chatMessages, tempUserChatMessage, tempAssistantChatMessage]
  }

  setChatMessages(newMessages)

  return {
    tempUserChatMessage,
    tempAssistantChatMessage
  }
}

// ----------------- Handle local chat -----------------
export const handleLocalChat = async (
  payload: ChatPayload,
  chatSettings: ChatSettings,
  tempAssistantMessage: ChatMessage,
  isRegeneration: boolean,
  newAbortController: AbortController,
  setIsGenerating: React.Dispatch<React.SetStateAction<boolean>>,
  setFirstTokenReceived: React.Dispatch<React.SetStateAction<boolean>>,
  setChatMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>,
  setToolInUse: React.Dispatch<React.SetStateAction<string>>
) => {
  const formattedMessages = await buildFinalMessages(payload, "", [])

  const response = await fetch("/api/chat/local", {
    method: "POST",
    body: JSON.stringify({
      model: chatSettings.model,
      messages: formattedMessages,
      temperature: chatSettings.temperature
    }),
    signal: newAbortController.signal
  })

  if (!response.ok) {
    const errorData = await response.json()
    toast.error(errorData.message || "Error sending chat request")
    setIsGenerating(false)
    setChatMessages(prev => prev.slice(0, -2))
    throw new Error("Chat request failed")
  }

  return await processResponse(
    response,
    isRegeneration
      ? payload.chatMessages[payload.chatMessages.length - 1]
      : tempAssistantMessage,
    newAbortController,
    setFirstTokenReceived,
    setChatMessages,
    setToolInUse
  )
}

// ----------------- Process response -----------------
export const processResponse = async (
  response: Response,
  lastChatMessage: ChatMessage,
  controller: AbortController,
  setFirstTokenReceived: React.Dispatch<React.SetStateAction<boolean>>,
  setChatMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>,
  setToolInUse: React.Dispatch<React.SetStateAction<string>>
) => {
  let fullText = ""
  if (response.body) {
    const reader = response.body.getReader()
    const decoder = new TextDecoder()
    let done = false

    while (!done) {
      const { value, done: doneReading } = await reader.read()
      done = doneReading
      const chunk = decoder.decode(value)
      fullText += chunk
      
      setFirstTokenReceived(true)
      setToolInUse("none")

      setChatMessages(prev =>
        prev.map(msg =>
          msg.id === lastChatMessage.id
            ? { ...msg, content: fullText }
            : msg
        )
      )
    }

    return fullText
  } else {
    throw new Error("Response body is null")
  }
}

// ----------------- Handle hosted chat -----------------
export const handleHostedChat = async (
  payload: ChatPayload,
  chatSettings: ChatSettings,
  modelData: LLM,
  tempAssistantMessage: ChatMessage,
  isRegeneration: boolean,
  newAbortController: AbortController,
  chatImages: any[],
  setIsGenerating: React.Dispatch<React.SetStateAction<boolean>>,
  setFirstTokenReceived: React.Dispatch<React.SetStateAction<boolean>>,
  setChatMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>,
  setToolInUse: React.Dispatch<React.SetStateAction<string>>
) => {
  let draftMessages = await buildFinalMessages(payload, "", chatImages)
  let formattedMessages: any[] = draftMessages

  if (modelData.provider === "google") {
    formattedMessages = await adaptMessagesForGoogleGemini(payload, draftMessages)
  }

  const response = await fetch("/api/chat/hosted", {
    method: "POST",
    body: JSON.stringify({
      chatSettings: payload.chatSettings,
      messages: formattedMessages
    }),
    signal: newAbortController.signal
  })

  if (!response.ok) {
    const errorData = await response.json()
    toast.error(errorData.message || "Error sending chat request")
    setIsGenerating(false)
    setChatMessages(prev => prev.slice(0, -2))
    throw new Error("Chat request failed")
  }

  return await processResponse(
    response,
    isRegeneration
      ? payload.chatMessages[payload.chatMessages.length - 1]
      : tempAssistantMessage,
    newAbortController,
    setFirstTokenReceived,
    setChatMessages,
    setToolInUse
  )
}

// ----------------- Add useChatHandler hook -----------------
export const useChatHandler = () => {
  const chatInputRef = useRef<HTMLTextAreaElement | null>(null)
  const abortControllerRef = useRef<AbortController | null>(null)

  const { setChatMessages } = useChatbotUIContext()

  const handleFocusChatInput = () => {
    chatInputRef.current?.focus()
  }

  const handleSendMessage = (
    userInput: string,
    chatMessages: ChatMessage[],
    isRegeneration: boolean
  ) => {
    console.log("Sending message:", userInput)
    // 👉 you can integrate createTempMessages + handleLocalChat/handleHostedChat here later
  }

  const handleStopMessage = () => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort()
    }
  }

  // ----------------- ✅ NEW CHAT -----------------
  const handleNewChat = () => {
    setChatMessages([]) // clear messages to start fresh
    handleFocusChatInput()
  }

  return {
    chatInputRef,
    handleSendMessage,
    handleStopMessage,
    handleFocusChatInput,
    handleNewChat 
  }
}
