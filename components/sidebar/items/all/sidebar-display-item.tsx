import { cn } from "@/lib/utils"
import { useRouter } from "next/navigation"
import { FC, useRef, useState } from "react"
import { SidebarUpdateItem } from "./sidebar-update-item"

interface SidebarItemProps {
  item: any
  isTyping: boolean
  contentType: string
  icon: React.ReactNode
  updateState: any
  renderInputs: (renderState: any) => React.JSX.Element
  onAction?: (item: any) => void
}

export const SidebarItem: FC<SidebarItemProps> = ({
  item,
  contentType,
  updateState,
  renderInputs,
  icon,
  isTyping,
  onAction
}) => {
  const router = useRouter()
  const itemRef = useRef<HTMLDivElement>(null)
  const [isHovering, setIsHovering] = useState(false)

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter") {
      e.stopPropagation()
      itemRef.current?.click()
    }
  }

  const handleClickAction = async (e: React.MouseEvent<SVGSVGElement, MouseEvent>) => {
    e.stopPropagation()
    if (onAction) {
      onAction(item)
    }
  }

  return (
    <SidebarUpdateItem
      item={item}
      isTyping={isTyping}
      contentType={contentType}
      updateState={updateState}
      renderInputs={renderInputs}
      onUpdate={(itemId, updates) => {
        // Handle update logic in parent component
        console.log("Update item:", itemId, updates)
      }}
      onDelete={(itemId) => {
        // Handle delete logic in parent component
        console.log("Delete item:", itemId)
      }}
    >
      <div
        ref={itemRef}
        className={cn(
          "hover:bg-accent flex w-full cursor-pointer items-center rounded p-2 hover:opacity-50 focus:outline-none"
        )}
        tabIndex={0}
        onKeyDown={handleKeyDown}
        onMouseEnter={() => setIsHovering(true)}
        onMouseLeave={() => setIsHovering(false)}
      >
        {icon}
        <div className="ml-3 flex-1 truncate text-sm font-semibold">
          {item.name}
        </div>
      </div>
    </SidebarUpdateItem>
  )
}