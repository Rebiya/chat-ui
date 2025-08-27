"use client"

import { FC, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { toast } from "sonner"
import { useChatbotUIContext } from "@/context/context"
import { ChatFile, ChatMessage, ChatSettings, LLM, OpenRouterLLM } from "@/types"
import { fetchHostedModels, fetchOllamaModels, fetchOpenRouterModels } from "@/lib/models/fetch-models"

interface GlobalStateProps {
  children: React.ReactNode
}

export const GlobalState: FC<GlobalStateProps> = ({ children }) => {
  const router = useRouter()
  const {
    setChatMessages,
    setChatSettings,
    setUserInput,
    setNewMessageImages,
    setNewMessageFiles,
    setChatFiles,
    setChatImages,
    setAvailableLocalModels,
    setAvailableOpenRouterModels,
    setModels
  } = useChatbotUIContext()

  // -------------------- STATE --------------------
  const [isGenerating, setIsGenerating] = useState(false)
  const [firstTokenReceived, setFirstTokenReceived] = useState(false)
  const [abortController, setAbortController] = useState<AbortController | null>(null)

  const [isPromptPickerOpen, setIsPromptPickerOpen] = useState(false)
  const [slashCommand, setSlashCommand] = useState("")
  const [isFilePickerOpen, setIsFilePickerOpen] = useState(false)
  const [hashtagCommand, setHashtagCommand] = useState("")
  const [isToolPickerOpen, setIsToolPickerOpen] = useState(false)
  const [toolCommand, setToolCommand] = useState("")
  const [focusPrompt, setFocusPrompt] = useState(false)
  const [focusFile, setFocusFile] = useState(false)
  const [focusTool, setFocusTool] = useState(false)
  const [focusAssistant, setFocusAssistant] = useState(false)
  const [atCommand, setAtCommand] = useState("")
  const [isAssistantPickerOpen, setIsAssistantPickerOpen] = useState(false)

  const [useRetrieval, setUseRetrieval] = useState(true)
  const [sourceCount, setSourceCount] = useState(4)
  const [selectedTools, setSelectedTools] = useState<string[]>([])
  const [toolInUse, setToolInUse] = useState("none")

  const [availableHostedModels, setAvailableHostedModels] = useState<LLM[]>([])
  const [envKeyMap, setEnvKeyMap] = useState<Record<string, string>>({})

  // -------------------- INITIAL FETCH --------------------
  useEffect(() => {
    ;(async () => {
      try {
        // Hosted models (OpenAI, Azure, Anthropic, etc.)
        const hostedModelsRes = await fetchHostedModels()
        setAvailableHostedModels(hostedModelsRes.hostedModels || [])

        // OpenRouter
        if (
          process.env.NEXT_PUBLIC_OPENROUTER_API_KEY
        ) {
          const openRouterModels = await fetchOpenRouterModels()
          setAvailableOpenRouterModels(openRouterModels)
        }

        // Ollama
        if (process.env.NEXT_PUBLIC_OLLAMA_URL) {
          const localModels = await fetchOllamaModels()
          setAvailableLocalModels(localModels)
        }
      } catch (err) {
        console.error("Error fetching models:", err)
        toast.error("Error fetching models: " + err)
      }
    })()
  }, [])

  return (
    <>{children}</>
  )
}
