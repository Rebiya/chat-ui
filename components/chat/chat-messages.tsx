import { useChatHandler } from "@/components/chat/chat-hooks/use-chat-handler"
import { useChatbotUIContext } from "@/context/context" 
import { FC, useState } from "react"
import { Message } from "../messages/message"
import { ChatMessage } from "@/types"

interface ChatMessagesProps {}

export const ChatMessages: FC<ChatMessagesProps> = ({}) => {
  const { chatMessages, chatFileItems } = useChatbotUIContext() 

  const { handleSendMessage } = useChatHandler()

  const [editingMessage, setEditingMessage] = useState<ChatMessage | undefined>()

  // adapter to match Message's onSubmitEdit signature
  const handleEditSubmit = (value: string, sequenceNumber: number) => {
    handleSendMessage(value, chatMessages, false)
  }

  return chatMessages
    // since ChatMessage doesn't have .message, sort directly by createdAt
    .sort((a, b) => (a.createdAt?.getTime() ?? 0) - (b.createdAt?.getTime() ?? 0))
    .map((chatMessage, index, array) => {
      const messageFileItems = chatFileItems.filter(
        (chatFileItem, _, self) =>
          chatMessage.fileItems?.includes(chatFileItem.id) &&
          self.findIndex(item => item.id === chatFileItem.id) === _
      )

      return (
        <Message
          key={chatMessage.id}
          message={chatMessage}
          fileItems={messageFileItems}
          isEditing={editingMessage?.id === chatMessage.id}
          isLast={index === array.length - 1}
          onStartEdit={setEditingMessage}
          onCancelEdit={() => setEditingMessage(undefined)}
          onSubmitEdit={handleEditSubmit} // adapter
          files={[]} isGenerating={false} firstTokenReceived={false} toolInUse={""} assistants={[]} selectedAssistant={undefined} assistantImages={[]} profile={undefined} models={[]} availableLocalModels={[]} availableOpenRouterModels={[]} chatImages={[]} onRegenerate={function (content: string): void {
            throw new Error("Function not implemented.")
          } }        />
      )
    })
}
