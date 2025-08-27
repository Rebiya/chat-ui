"use client"

import React, { createContext, useContext, useState, useMemo } from "react"
import { ChatSettings, ChatMessage, ChatFile, LLM, LLMID, MessageImage } from "@/types"

// ----------------- Types -----------------
interface ChatbotUIContextType {
  // Chat State
  chatMessages: ChatMessage[]
  setChatMessages: React.Dispatch<React.SetStateAction<ChatMessage[]>>
  chatSettings: ChatSettings
  setChatSettings: React.Dispatch<React.SetStateAction<ChatSettings>>

  // User Input
  userInput: string
  setUserInput: React.Dispatch<React.SetStateAction<string>>

  // Models
  models: LLM[]
  setModels: React.Dispatch<React.SetStateAction<LLM[]>>
  availableLocalModels: LLM[]
  setAvailableLocalModels: React.Dispatch<React.SetStateAction<LLM[]>>
  availableOpenRouterModels: LLM[]
  setAvailableOpenRouterModels: React.Dispatch<React.SetStateAction<LLM[]>>

  // Attachments
  chatFiles: ChatFile[]
  setChatFiles: React.Dispatch<React.SetStateAction<ChatFile[]>>
  newMessageFiles: ChatFile[]
  setNewMessageFiles: React.Dispatch<React.SetStateAction<ChatFile[]>>
  chatImages: MessageImage[]
  setChatImages: React.Dispatch<React.SetStateAction<MessageImage[]>>
  newMessageImages: MessageImage[]
  setNewMessageImages: React.Dispatch<React.SetStateAction<MessageImage[]>>
  showFilesDisplay: boolean
  setShowFilesDisplay: React.Dispatch<React.SetStateAction<boolean>>

  // Derived
  chatFileItems: ChatFile[]

  // Tools
  selectedTools: any[]
  setSelectedTools: React.Dispatch<React.SetStateAction<any[]>>
  toolInUse: string
  setToolInUse: React.Dispatch<React.SetStateAction<string>>
  tools: any[]                                   // ✅ added
  setTools: React.Dispatch<React.SetStateAction<any[]>> // ✅ added

  // UI State
  isGenerating: boolean
  setIsGenerating: React.Dispatch<React.SetStateAction<boolean>>
  firstTokenReceived: boolean
  setFirstTokenReceived: React.Dispatch<React.SetStateAction<boolean>>
  abortController: AbortController | null
  setAbortController: React.Dispatch<React.SetStateAction<AbortController | null>>

  // Command State
  isPromptPickerOpen: boolean
  setIsPromptPickerOpen: React.Dispatch<React.SetStateAction<boolean>>
  slashCommand: string
  setSlashCommand: React.Dispatch<React.SetStateAction<string>>
  isFilePickerOpen: boolean
  setIsFilePickerOpen: React.Dispatch<React.SetStateAction<boolean>>
  hashtagCommand: string
  setHashtagCommand: React.Dispatch<React.SetStateAction<string>>
  isToolPickerOpen: boolean
  setIsToolPickerOpen: React.Dispatch<React.SetStateAction<boolean>>
  toolCommand: string
  setToolCommand: React.Dispatch<React.SetStateAction<string>>
  isAssistantPickerOpen: boolean
  setIsAssistantPickerOpen: React.Dispatch<React.SetStateAction<boolean>>
  atCommand: string
  setAtCommand: React.Dispatch<React.SetStateAction<string>>
  useRetrieval: boolean
  setUseRetrieval: React.Dispatch<React.SetStateAction<boolean>>

  // Presets & Assistants (frontend only)
  presets: any[]
  setPresets: React.Dispatch<React.SetStateAction<any[]>>
  selectedPreset: any | null
  setSelectedPreset: React.Dispatch<React.SetStateAction<any | null>>
  assistants: any[]
  setAssistants: React.Dispatch<React.SetStateAction<any[]>>
  selectedAssistant: any | null
  setSelectedAssistant: React.Dispatch<React.SetStateAction<any | null>>

  // Retrieval settings
  sourceCount: number
  setSourceCount: React.Dispatch<React.SetStateAction<number>>
}

// ----------------- Context -----------------
const ChatbotUIContext = createContext<ChatbotUIContextType | undefined>(undefined)

export const ChatbotUIProvider = ({ children }: { children: React.ReactNode }) => {
  // Chat State
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([])
  const [chatSettings, setChatSettings] = useState<ChatSettings>({
    model: "gpt-4" as LLMID,
    prompt: "You are a helpful AI assistant.",
    temperature: 0.7,
    contextLength: 4096,
    includeProfileContext: false,
    includeWorkspaceInstructions: false,
    embeddingsProvider: "openai"
  })

  // User Input
  const [userInput, setUserInput] = useState("")

  // Models
  const [models, setModels] = useState<LLM[]>([])
  const [availableLocalModels, setAvailableLocalModels] = useState<LLM[]>([])
  const [availableOpenRouterModels, setAvailableOpenRouterModels] = useState<LLM[]>([])

  // Attachments
  const [chatFiles, setChatFiles] = useState<ChatFile[]>([])
  const [newMessageFiles, setNewMessageFiles] = useState<ChatFile[]>([])
  const [chatImages, setChatImages] = useState<MessageImage[]>([])
  const [newMessageImages, setNewMessageImages] = useState<MessageImage[]>([])
  const [showFilesDisplay, setShowFilesDisplay] = useState(false)

  // Derived
  const chatFileItems = useMemo(() => chatFiles, [chatFiles])

  // Tools
  const [selectedTools, setSelectedTools] = useState<any[]>([])
  const [toolInUse, setToolInUse] = useState<string>("none")
  const [tools, setTools] = useState<any[]>([])  // ✅ new state

  // UI State
  const [isGenerating, setIsGenerating] = useState(false)
  const [firstTokenReceived, setFirstTokenReceived] = useState(false)
  const [abortController, setAbortController] = useState<AbortController | null>(null)

  // Command State
  const [isPromptPickerOpen, setIsPromptPickerOpen] = useState(false)
  const [slashCommand, setSlashCommand] = useState("")
  const [isFilePickerOpen, setIsFilePickerOpen] = useState(false)
  const [hashtagCommand, setHashtagCommand] = useState("")
  const [isToolPickerOpen, setIsToolPickerOpen] = useState(false)
  const [toolCommand, setToolCommand] = useState("")
  const [isAssistantPickerOpen, setIsAssistantPickerOpen] = useState(false)
  const [atCommand, setAtCommand] = useState("")
  const [useRetrieval, setUseRetrieval] = useState(false)

  // Presets & Assistants
  const [presets, setPresets] = useState<any[]>([])
  const [selectedPreset, setSelectedPreset] = useState<any | null>(null)
  const [assistants, setAssistants] = useState<any[]>([])
  const [selectedAssistant, setSelectedAssistant] = useState<any | null>(null)

  // Retrieval settings
  const [sourceCount, setSourceCount] = useState<number>(3)

  return (
    <ChatbotUIContext.Provider
      value={{
        chatMessages,
        setChatMessages,
        chatSettings,
        setChatSettings,
        userInput,
        setUserInput,
        models,
        setModels,
        availableLocalModels,
        setAvailableLocalModels,
        availableOpenRouterModels,
        setAvailableOpenRouterModels,
        chatFiles,
        setChatFiles,
        newMessageFiles,
        setNewMessageFiles,
        chatImages,
        setChatImages,
        newMessageImages,
        setNewMessageImages,
        showFilesDisplay,
        setShowFilesDisplay,
        chatFileItems,
        selectedTools,
        setSelectedTools,
        toolInUse,
        setToolInUse,
        tools,       // ✅ exposed
        setTools,    // ✅ exposed
        isGenerating,
        setIsGenerating,
        firstTokenReceived,
        setFirstTokenReceived,
        abortController,
        setAbortController,
        isPromptPickerOpen,
        setIsPromptPickerOpen,
        slashCommand,
        setSlashCommand,
        isFilePickerOpen,
        setIsFilePickerOpen,
        hashtagCommand,
        setHashtagCommand,
        isToolPickerOpen,
        setIsToolPickerOpen,
        toolCommand,
        setToolCommand,
        isAssistantPickerOpen,
        setIsAssistantPickerOpen,
        atCommand,
        setAtCommand,
        useRetrieval,
        setUseRetrieval,
        presets,
        setPresets,
        selectedPreset,
        setSelectedPreset,
        assistants,
        setAssistants,
        selectedAssistant,
        setSelectedAssistant,
        sourceCount,
        setSourceCount
      }}
    >
      {children}
    </ChatbotUIContext.Provider>
  )
}

// Hook
export const useChatbotUIContext = () => {
  const context = useContext(ChatbotUIContext)
  if (!context) throw new Error("useChatbotUIContext must be used within ChatbotUIProvider")
  return context
}
