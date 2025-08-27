import Loading from "@/app/[locale]/loading"
import useHotkey from "@/lib/hooks/use-hotkey"
import { LLMID, MessageImage } from "@/types"
import { useParams } from "next/navigation"
import { FC, useEffect, useState } from "react"
import { ChatHelp } from "./chat-help"
import { useScroll } from "./chat-hooks/use-scroll"
import { ChatInput } from "./chat-input"
import { ChatMessages } from "./chat-messages"
import { ChatScrollButtons } from "./chat-scroll-buttons"
import { ChatSecondaryButtons } from "./chat-secondary-buttons"

interface Chat {
  id: string
  name: string
  model: LLMID
  prompt: string
  temperature: number
  context_length: number
  include_profile_context: boolean
  include_workspace_instructions: boolean
  embeddings_provider: "openai" | "local"
  assistant_id?: string
}

interface Assistant {
  id: string
  name: string
}

interface ChatUIProps {
  selectedChat: Chat | null
  assistants: Assistant[]
  onNewChat: () => void
  onFocusChatInput: () => void
  onSetChatMessages: (messages: any[]) => void
  onSetSelectedChat: (chat: Chat | null) => void
  onSetChatSettings: (settings: {
    model: LLMID
    prompt: string
    temperature: number
    contextLength: number
    includeProfileContext: boolean
    includeWorkspaceInstructions: boolean
    embeddingsProvider: "openai" | "local"
  }) => void
  onSetChatImages: (images: MessageImage[]) => void
  onSetSelectedAssistant: (assistant: Assistant | null) => void
  onSetChatFileItems: (fileItems: any[]) => void
  onSetChatFiles: (files: any[]) => void
  onSetShowFilesDisplay: (show: boolean) => void
  onSetUseRetrieval: (use: boolean) => void
  onSetSelectedTools: (tools: any[]) => void
  onFetchMessages?: (chatId: string) => Promise<any[]>
  onFetchChat?: (chatId: string) => Promise<Chat | null>
  onFetchAssistantTools?: (assistantId: string) => Promise<any[]>
  onFetchChatFiles?: (chatId: string) => Promise<any[]>
  onFetchMessageFileItems?: (messageId: string) => Promise<any[]>
  onGetMessageImage?: (imagePath: string) => Promise<string | null>
  onConvertBlobToBase64?: (blob: Blob) => Promise<string>
}

export const ChatUI: FC<ChatUIProps> = ({
  selectedChat,
  assistants,
  onNewChat,
  onFocusChatInput,
  onSetChatMessages,
  onSetSelectedChat,
  onSetChatSettings,
  onSetChatImages,
  onSetSelectedAssistant,
  onSetChatFileItems,
  onSetChatFiles,
  onSetShowFilesDisplay,
  onSetUseRetrieval,
  onSetSelectedTools,
  onFetchMessages,
  onFetchChat,
  onFetchAssistantTools,
  onFetchChatFiles,
  onFetchMessageFileItems,
  onGetMessageImage,
  onConvertBlobToBase64
}) => {
  useHotkey("o", () => onNewChat())

  const params = useParams()

  const {
    messagesStartRef,
    messagesEndRef,
    handleScroll,
    scrollToBottom,
    setIsAtBottom,
    isAtTop,
    isAtBottom,
    isOverflowing,
    scrollToTop
  } = useScroll()

  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchData = async () => {
      await fetchMessages()
      await fetchChat()

      scrollToBottom()
      setIsAtBottom(true)
    }

    if (params.chatid) {
      fetchData().then(() => {
        onFocusChatInput()
        setLoading(false)
      })
    } else {
      setLoading(false)
    }
  }, [])

  const fetchMessages = async () => {
    if (!onFetchMessages || !params.chatid) return

    const fetchedMessages = await onFetchMessages(params.chatid as string)

    if (onGetMessageImage && onConvertBlobToBase64) {
      const imagePromises: Promise<MessageImage>[] = fetchedMessages.flatMap(
        message =>
          message.image_paths
            ? message.image_paths.map(async (imagePath: string) => {
                const url = await onGetMessageImage!(imagePath)

                if (url) {
                  const response = await fetch(url)
                  const blob = await response.blob()
                  const base64 = await onConvertBlobToBase64!(blob)

                  return {
                    messageId: message.id,
                    path: imagePath,
                    base64,
                    url,
                    file: null
                  }
                }

                return {
                  messageId: message.id,
                  path: imagePath,
                  base64: "",
                  url,
                  file: null
                }
              })
            : []
      )

      const images: MessageImage[] = await Promise.all(imagePromises.flat())
      onSetChatImages(images)
    }

    if (onFetchMessageFileItems) {
      const messageFileItemPromises = fetchedMessages.map(
        async message => await onFetchMessageFileItems(message.id)
      )

      const messageFileItems = await Promise.all(messageFileItemPromises)
      const uniqueFileItems = messageFileItems.flatMap(itemArray =>
        itemArray.map((item: any) => item.file_items).flat()
      )
      onSetChatFileItems(uniqueFileItems)
    }

    if (onFetchChatFiles) {
      const chatFiles = await onFetchChatFiles(params.chatid as string)
      onSetChatFiles(
        chatFiles.map((file: any) => ({
          id: file.id,
          name: file.name,
          type: file.type,
          file: null
        }))
      )
    }

    onSetUseRetrieval(true)
    onSetShowFilesDisplay(true)

    const fetchedChatMessages = fetchedMessages.map((message: any) => {
      return {
        message,
        fileItems: [] // Simplified for frontend-only version
      }
    })

    onSetChatMessages(fetchedChatMessages)
  }

  const fetchChat = async () => {
    if (!onFetchChat || !params.chatid) return

    const chat = await onFetchChat(params.chatid as string)
    if (!chat) return

    onSetSelectedChat(chat)

    if (chat.assistant_id) {
      const assistant = assistants.find(
        assistant => assistant.id === chat.assistant_id
      )

      if (assistant) {
        onSetSelectedAssistant(assistant)

        if (onFetchAssistantTools) {
          const assistantTools = await onFetchAssistantTools(assistant.id)
          onSetSelectedTools(assistantTools)
        }
      }
    }

    onSetChatSettings({
      model: chat.model as LLMID,
      prompt: chat.prompt,
      temperature: chat.temperature,
      contextLength: chat.context_length,
      includeProfileContext: chat.include_profile_context,
      includeWorkspaceInstructions: chat.include_workspace_instructions,
      embeddingsProvider: chat.embeddings_provider as "openai" | "local"
    })
  }

  if (loading) {
    return <Loading />
  }

  return (
    <div className="relative flex h-full flex-col items-center">
      <div className="absolute left-4 top-2.5 flex justify-center">
        <ChatScrollButtons
          isAtTop={isAtTop}
          isAtBottom={isAtBottom}
          isOverflowing={isOverflowing}
          scrollToTop={scrollToTop}
          scrollToBottom={scrollToBottom}
        />
      </div>

      <div className="absolute right-4 top-1 flex h-[40px] items-center space-x-2">
        <ChatSecondaryButtons
          selectedChat={selectedChat}
          onNewChat={onNewChat}
        />
      </div>

      <div className="bg-secondary flex max-h-[50px] min-h-[50px] w-full items-center justify-center border-b-2 font-bold">
        <div className="max-w-[200px] truncate sm:max-w-[400px] md:max-w-[500px] lg:max-w-[600px] xl:max-w-[700px]">
          {selectedChat?.name || "Chat"}
        </div>
      </div>

      <div
        className="flex size-full flex-col overflow-auto border-b"
        onScroll={handleScroll}
      >
        <div ref={messagesStartRef} />

        <ChatMessages />

        <div ref={messagesEndRef} />
      </div>

      <div className="relative w-full min-w-[300px] items-end px-2 pb-3 pt-0 sm:w-[600px] sm:pb-8 sm:pt-5 md:w-[700px] lg:w-[700px] xl:w-[800px]">
        <ChatInput />
      </div>

      <div className="absolute bottom-2 right-2 hidden md:block lg:bottom-4 lg:right-4">
        <ChatHelp />
      </div>
    </div>
  )
}