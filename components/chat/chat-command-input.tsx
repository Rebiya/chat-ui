import { FC, useState } from "react"
import { AssistantPicker } from "./assistant-picker"
import { usePromptAndCommand } from "./chat-hooks/use-prompt-and-command"
import { FilePicker } from "./file-picker"
import { PromptPicker } from "./prompt-picker"
import { ToolPicker } from "./tool-picker"

// Frontend-only types
interface File {
  id: string
  name: string
  type: string
  description?: string
}

interface Collection {
  id: string
  name: string
  description?: string
}

interface ChatCommandInputProps {
  newMessageFiles: File[]
  chatFiles: File[]
  isFilePickerOpen: boolean
  setIsFilePickerOpen: (isOpen: boolean) => void
  hashtagCommand: string
}

export const ChatCommandInput: FC<ChatCommandInputProps> = ({
  newMessageFiles,
  chatFiles,
  isFilePickerOpen,
  setIsFilePickerOpen,
  hashtagCommand
}) => {
  const { handleSelectUserFile, handleSelectUserCollection } = usePromptAndCommand()

  return (
    <>
      <PromptPicker prompts={[]} isPromptPickerOpen={false} setIsPromptPickerOpen={function (isOpen: boolean): void {
        throw new Error("Function not implemented.")
      } } focusPrompt={false} slashCommand={""} onSelectPrompt={function (prompt: Prompt): void {
        throw new Error("Function not implemented.")
      } } />

      <FilePicker
        isOpen={isFilePickerOpen}
        searchQuery={hashtagCommand}
        onOpenChange={setIsFilePickerOpen}
        selectedFileIds={[...newMessageFiles, ...chatFiles].map(file => file.id)}
        selectedCollectionIds={[]}
        onSelectFile={handleSelectUserFile}
        onSelectCollection={handleSelectUserCollection}
        isFocused={false} files={[]} collections={[]} setIsFilePickerOpen={function (isOpen: boolean): void {
          throw new Error("Function not implemented.")
        } }      />

      <ToolPicker tools={[]} focusTool={false} toolCommand={""} isToolPickerOpen={false} setIsToolPickerOpen={function (isOpen: boolean): void {
        throw new Error("Function not implemented.")
      } } onSelectTool={function (tool: Tool): void {
        throw new Error("Function not implemented.")
      } } />

      <AssistantPicker />
    </>
  )
}