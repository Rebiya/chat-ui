"use client"

import { ChatHelp } from "@/components/chat/chat-help"
import { ChatInput } from "@/components/chat/chat-input"
import { ChatSettings } from "@/components/chat/chat-settings"
import { ChatUI } from "@/components/chat/chat-ui"
import { QuickSettings } from "@/components/chat/quick-settings"
import { Brand } from "@/components/ui/brand"
import useHotkey from "@/lib/hooks/use-hotkey"
import { useTheme } from "next-themes"
import { useState } from "react"

export default function ChatPage() {
  const [chatMessages, setChatMessages] = useState<any[]>([])
  const [selectedChat, setSelectedChat] = useState<any>(null)
  const [chatSettings, setChatSettings] = useState<any>(null)
  const [selectedAssistant, setSelectedAssistant] = useState<any>(null)
  const [selectedPreset, setSelectedPreset] = useState<any>(null)
  const [assistantImages, setAssistantImages] = useState<any[]>([])
  const [chatFiles, setChatFiles] = useState<any[]>([])
  const [selectedTools, setSelectedTools] = useState<any[]>([])
  const [showFilesDisplay, setShowFilesDisplay] = useState(false)
  const [selectedWorkspace, setSelectedWorkspace] = useState<any>(null)
  
  useHotkey("o", () => handleNewChat())
  useHotkey("l", () => {
    handleFocusChatInput()
  })

  const handleNewChat = () => {
    // Client-side new chat logic
    setChatMessages([])
    setSelectedChat(null)
    console.log("New chat started")
  }

  const handleFocusChatInput = () => {
    // Client-side focus logic
    const chatInput = document.querySelector("textarea")
    chatInput?.focus()
  }

  const { theme } = useTheme()

  // Mock data for demonstration with proper typing
  const presets: any[] = []
  const assistants: any[] = []
  const models: any[] = []
  const availableHostedModels: any[] = []
  const availableLocalModels: any[] = []
  const availableOpenRouterModels: any[] = []

  return (
    <>
      {chatMessages.length === 0 ? (
        <div className="relative flex h-full flex-col items-center justify-center">
          <div className="top-50% left-50% -translate-x-50% -translate-y-50% absolute mb-20">
            <Brand theme={theme === "dark" ? "dark" : "light"} />
          </div>

          <div className="absolute left-2 top-2">
            <QuickSettings
              presets={presets}
              assistants={assistants}
              selectedAssistant={selectedAssistant}
              selectedPreset={selectedPreset}
              chatSettings={chatSettings}
              setSelectedPreset={setSelectedPreset}
              setSelectedAssistant={setSelectedAssistant}
              setChatSettings={setChatSettings}
              assistantImages={assistantImages}
              setChatFiles={setChatFiles}
              setSelectedTools={setSelectedTools}
              setShowFilesDisplay={setShowFilesDisplay}
              selectedWorkspace={selectedWorkspace}
            />
          </div>

          <div className="absolute right-2 top-2">
            <ChatSettings
              chatSettings={chatSettings}
              setChatSettings={setChatSettings}
              models={models}
              availableHostedModels={availableHostedModels}
              availableLocalModels={availableLocalModels}
              availableOpenRouterModels={availableOpenRouterModels}
            />
          </div>

          <div className="flex grow flex-col items-center justify-center" />

          <div className="w-full min-w-[300px] items-end px-2 pb-3 pt-0 sm:w-[600px] sm:pb-8 sm:pt-5 md:w-[700px] lg:w-[700px] xl:w-[800px]">
            <ChatInput />
          </div>

          <div className="absolute bottom-2 right-2 hidden md:block lg:bottom-4 lg:right-4">
            <ChatHelp />
          </div>
        </div>
      ) : (
        <ChatUI
          selectedChat={selectedChat}
          assistants={assistants}
          onNewChat={handleNewChat}
          onFocusChatInput={handleFocusChatInput}
          onSetChatMessages={setChatMessages}
          onSetSelectedChat={setSelectedChat}
          onSetChatSettings={setChatSettings}
          onSetChatImages={() => {}}
          onSetSelectedAssistant={setSelectedAssistant}
          onSetChatFileItems={() => {}}
          onSetChatFiles={setChatFiles}
          onSetShowFilesDisplay={setShowFilesDisplay}
          onSetUseRetrieval={() => {}}
          onSetSelectedTools={setSelectedTools}
        />
      )}
    </>
  )
}