"use client"

import { FC, useEffect, useState } from "react"
import { SidebarCreateItem } from "@/components/sidebar/items/all/sidebar-create-item"
import { ChatSettingsForm } from "@/components/ui/chat-settings-form"
import ImagePicker from "@/components/ui/image-picker"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { AssistantRetrievalSelect } from "./assistant-retrieval-select"
import { AssistantToolSelect } from "./assistant-tool-select"
import { FileItem, CollectionItem, ToolItem } from "./assistant-item"

interface CreateAssistantProps {
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
  onCreate: (assistantData: any) => void // Add this prop
  availableFiles: FileItem[]
  availableCollections: CollectionItem[]
  availableTools: ToolItem[]
}

export const CreateAssistant: FC<CreateAssistantProps> = ({
  isOpen,
  onOpenChange,
  onCreate, // Add this prop
  availableFiles,
  availableCollections,
  availableTools
}) => {
  const [name, setName] = useState("")
  const [isTyping, setIsTyping] = useState(false)
  const [description, setDescription] = useState("")
  const [assistantChatSettings, setAssistantChatSettings] = useState({
    model: "",
    prompt: "",
    temperature: 0.7,
    contextLength: 4000,
    includeProfileContext: false,
    includeWorkspaceInstructions: false
  })
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [imageLink, setImageLink] = useState("")
  const [selectedFiles, setSelectedFiles] = useState<FileItem[]>([])
  const [selectedCollections, setSelectedCollections] = useState<CollectionItem[]>([])
  const [selectedTools, setSelectedTools] = useState<ToolItem[]>([])

  // Auto-update prompt with assistant name
  useEffect(() => {
    setAssistantChatSettings(prev => {
      const previousPrompt = prev.prompt || ""
      const parts = previousPrompt.split(". ")
      parts[0] = name ? `You are ${name}` : ""
      return { ...prev, prompt: parts.join(". ") }
    })
  }, [name])

  const checkIfModelIsToolCompatible = () => {
    if (!assistantChatSettings.model) return false
    const compatibleModels = [
      "gpt-4-turbo-preview",
      "gpt-4-vision-preview",
      "gpt-3.5-turbo-1106",
      "gpt-4"
    ]
    return compatibleModels.includes(assistantChatSettings.model)
  }

  return (
    <SidebarCreateItem
      contentType="assistants"
      createState={{
        image: selectedImage, 
        name,
        description,
        ...assistantChatSettings,
        files: selectedFiles,
        collections: selectedCollections,
        tools: selectedTools
      }}
      isOpen={isOpen}
      isTyping={isTyping}
      onOpenChange={onOpenChange}
      onCreate={onCreate} // Pass the onCreate prop
      renderInputs={() => (
        <>
          {/* Name */}
          <div className="space-y-1">
            <Label>Name</Label>
            <Input
              placeholder="Assistant name..."
              value={name}
              onChange={e => setName(e.target.value)}
              maxLength={100}
            />
          </div>

          {/* Description */}
          <div className="space-y-1 pt-2">
            <Label>Description</Label>
            <Input
              placeholder="Assistant description..."
              value={description}
              onChange={e => setDescription(e.target.value)}
              maxLength={200}
            />
          </div>

          {/* Image */}
          <div className="space-y-1 pt-2">
            <Label className="flex space-x-1">
              <span>Image</span>
              <span className="text-xs">(optional)</span>
            </Label>
            <ImagePicker
              src={imageLink}
              image={selectedImage}
              onSrcChange={setImageLink}
              onImageChange={setSelectedImage}
              width={100}
              height={100}
            />
          </div>

          {/* Chat settings */}
          <ChatSettingsForm
            chatSettings={assistantChatSettings as any}
            onChangeChatSettings={setAssistantChatSettings}
            useAdvancedDropdown={true}
          />

          {/* Files & Collections */}
          <div className="space-y-1 pt-2">
            <Label>Files & Collections</Label>
            <AssistantRetrievalSelect
              availableFiles={availableFiles}
              availableCollections={availableCollections}
              selectedFiles={selectedFiles}
              selectedCollections={selectedCollections}
              onSelectFiles={setSelectedFiles}
              onSelectCollections={setSelectedCollections}
            />
          </div>

          {/* Tools */}
          {checkIfModelIsToolCompatible() ? (
            <div className="space-y-1">
              <Label>Tools</Label>
              <AssistantToolSelect
                availableTools={availableTools}
                selectedTools={selectedTools}
                onSelectTools={setSelectedTools}
              />
            </div>
          ) : (
            <div className="pt-1 font-semibold">
              Model is not compatible with tools.
            </div>
          )}
        </>
      )}
    />
  )
}