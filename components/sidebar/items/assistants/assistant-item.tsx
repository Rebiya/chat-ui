"use client"

import { FC, useEffect, useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { SidebarItem } from "../all/sidebar-display-item"
import { ChatSettingsForm } from "@/components/ui/chat-settings-form"
import ImagePicker from "@/components/ui/image-picker"
import { IconRobotFace } from "@tabler/icons-react"
import Image from "next/image"
import { AssistantRetrievalSelect } from "./assistant-retrieval-select"
import { AssistantToolSelect } from "./assistant-tool-select"

export interface FileItem {
  id: string
  name: string
  type: string
}
export interface CollectionItem {
  id: string
  name: string
}
export interface ToolItem {
  id: string
  name: string
}
export interface Assistant {
  id: string
  name: string
  description: string
  model: string
  prompt: string
  temperature: number
  contextLength: number
  includeProfileContext: boolean
  includeWorkspaceInstructions: boolean
  image?: string
}

interface AssistantItemProps {
  assistant: Assistant
  availableFiles: FileItem[]
  availableCollections: CollectionItem[]
  availableTools: ToolItem[]
}

export const AssistantItem: FC<AssistantItemProps> = ({
  assistant,
  availableFiles,
  availableCollections,
  availableTools
}) => {
  const [name, setName] = useState(assistant.name)
  const [description, setDescription] = useState(assistant.description)
  const [assistantChatSettings, setAssistantChatSettings] = useState({
    model: assistant.model,
    prompt: assistant.prompt,
    temperature: assistant.temperature,
    contextLength: assistant.contextLength,
    includeProfileContext: assistant.includeProfileContext,
    includeWorkspaceInstructions: assistant.includeWorkspaceInstructions
  })
  const [selectedImage, setSelectedImage] = useState<File | null>(null)
  const [imageLink, setImageLink] = useState(assistant.image || "")

  const [selectedFiles, setSelectedFiles] = useState<FileItem[]>([])
  const [selectedCollections, setSelectedCollections] = useState<CollectionItem[]>([])
  const [selectedTools, setSelectedTools] = useState<ToolItem[]>([])

  return (
    <SidebarItem
      item={assistant}
      isTyping={false}
      contentType="assistants"
      icon={
        imageLink ? (
          <Image
            style={{ width: "30px", height: "30px" }}
            className="rounded"
            src={imageLink}
            alt={assistant.name}
            width={30}
            height={30}
          />
        ) : (
          <IconRobotFace
            className="bg-primary text-secondary border-primary rounded border-DEFAULT p-1"
            size={30}
          />
        )
      }
      updateState={{
        image: selectedImage,
        name,
        description,
        ...assistantChatSettings
      }}
      renderInputs={(_renderState: any) => (
        <>
          <div className="space-y-1">
            <Label>Name</Label>
            <Input
              placeholder="Assistant name..."
              value={name}
              onChange={e => setName(e.target.value)}
              maxLength={100}
            />
          </div>

          <div className="space-y-1 pt-2">
            <Label>Description</Label>
            <Input
              placeholder="Assistant description..."
              value={description}
              onChange={e => setDescription(e.target.value)}
              maxLength={200}
            />
          </div>

          <div className="space-y-1">
            <Label>Image</Label>
            <ImagePicker
              src={imageLink}
              image={selectedImage}
              onSrcChange={setImageLink}
              onImageChange={setSelectedImage}
              width={100}
              height={100}
            />
          </div>

          <ChatSettingsForm
            chatSettings={assistantChatSettings as any}
            onChangeChatSettings={setAssistantChatSettings}
            useAdvancedDropdown={true}
          />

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

          <div className="space-y-1">
            <Label>Tools</Label>
            <AssistantToolSelect
              availableTools={availableTools}
              selectedTools={selectedTools}
              onSelectTools={setSelectedTools}
            />
          </div>
        </>
      )}
    />
  )
}
