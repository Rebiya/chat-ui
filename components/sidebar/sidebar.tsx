import { FC } from "react"
import { SIDEBAR_WIDTH } from "../ui/dashboard"
import { TabsContent } from "../ui/tabs"
import { SidebarContent } from "./sidebar-content"
import { useChatbotUIContext } from "@/context/context"

interface SidebarProps {
  activeTab: string
  showSidebar: boolean
}

export const Sidebar: FC<SidebarProps> = ({ activeTab, showSidebar }) => {
  const { chatMessages, presets, assistants, tools, models } = useChatbotUIContext()

  const renderSidebarContent = (type: string, data: any[]) => (
    <SidebarContent contentType={type} data={data} />
  )

  return (
    <TabsContent
      className="m-0 w-full space-y-2"
      style={{
        minWidth: showSidebar ? `calc(${SIDEBAR_WIDTH}px - 60px)` : "0px",
        maxWidth: showSidebar ? `calc(${SIDEBAR_WIDTH}px - 60px)` : "0px",
        width: showSidebar ? `calc(${SIDEBAR_WIDTH}px - 60px)` : "0px"
      }}
      value={activeTab}
    >
      <div className="flex h-full flex-col p-3">
        {(() => {
          switch (activeTab) {
            case "chats":
              return renderSidebarContent("Chats", chatMessages)
            case "presets":
              return renderSidebarContent("Presets", presets)
            case "assistants":
              return renderSidebarContent("Assistants", assistants)
            case "tools":
              return renderSidebarContent("Tools", tools)
            case "models":
              return renderSidebarContent("Models", models)
            default:
              return null
          }
        })()}
      </div>
    </TabsContent>
  )
}
