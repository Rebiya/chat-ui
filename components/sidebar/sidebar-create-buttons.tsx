"use client"

import { useChatHandler } from "@/components/chat/chat-hooks/use-chat-handler"
import { FC, useState } from "react"
import { Button } from "../ui/button"
import { CreateFile } from "./items/files/create-file"

// Only frontend UI state is kept
interface SidebarCreateButtonsProps {
  // You can remove contentType completely
}

export const SidebarCreateButtons: FC<SidebarCreateButtonsProps> = () => {
  const { handleNewChat } = useChatHandler()
  const [isCreatingFile, setIsCreatingFile] = useState(false)

  return (
    <div className="flex w-full space-x-2">
      {/* New Chat button */}
      <Button className="flex h-[36px] grow" onClick={() => handleNewChat()}>
        New Chat
      </Button>

      {/* New File button */}
      <Button className="flex h-[36px] grow" onClick={() => setIsCreatingFile(true)}>
        New File
      </Button>

      {isCreatingFile && (
        <CreateFile isOpen={isCreatingFile} onOpenChange={setIsCreatingFile} />
      )}
    </div>
  )
}
