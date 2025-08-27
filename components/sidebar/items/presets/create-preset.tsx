"use client"

import { FC, useState } from "react"
import { SidebarCreateItem } from "@/components/sidebar/items/all/sidebar-create-item"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ChatSettingsForm } from "@/components/ui/chat-settings-form"
import { useChatbotUIContext } from "@/context/context"

interface CreatePresetProps {
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
}

export const CreatePreset: FC<CreatePresetProps> = ({ isOpen, onOpenChange }) => {
  const { /* optional context usage */ } = useChatbotUIContext()

  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [presetChatSettings, setPresetChatSettings] = useState({
    model: "gpt-4",
    prompt: "You are a helpful AI assistant.",
    temperature: 0.7,
    contextLength: 4096,
    includeProfileContext: false,
    includeWorkspaceInstructions: false,
    embeddingsProvider: "openai"
  })

  return (
    <SidebarCreateItem
      contentType="presets"
      isOpen={isOpen}
      isTyping={isTyping}
      onOpenChange={onOpenChange}
      createState={{
        name,
        description,
        include_profile_context: presetChatSettings.includeProfileContext,
        include_workspace_instructions: presetChatSettings.includeWorkspaceInstructions,
        context_length: presetChatSettings.contextLength,
        model: presetChatSettings.model,
        prompt: presetChatSettings.prompt,
        temperature: presetChatSettings.temperature,
        embeddings_provider: presetChatSettings.embeddingsProvider
      }}
      renderInputs={() => (
        <>
          <div className="space-y-1">
            <Label>Name</Label>
            <Input
              placeholder="Preset name..."
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>

          <ChatSettingsForm
            chatSettings={presetChatSettings as any}
            onChangeChatSettings={setPresetChatSettings}
            useAdvancedDropdown={true}
          />
        </>
      )}
    />
  )
}
