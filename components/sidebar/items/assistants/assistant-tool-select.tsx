"use client"

import { FC, useRef, useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu"
import { IconBolt, IconChevronDown, IconCircleCheckFilled } from "@tabler/icons-react"
import { ToolItem } from "./assistant-item"

interface AssistantToolSelectProps {
  availableTools: ToolItem[]
  selectedTools: ToolItem[]
  onSelectTools: (tools: ToolItem[]) => void
}

export const AssistantToolSelect: FC<AssistantToolSelectProps> = ({
  availableTools,
  selectedTools,
  onSelectTools
}) => {
  const inputRef = useRef<HTMLInputElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  const [isOpen, setIsOpen] = useState(false)
  const [search, setSearch] = useState("")

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 100)
  }, [isOpen])

  const toggleTool = (tool: ToolItem) => {
    if (selectedTools.find(t => t.id === tool.id)) {
      onSelectTools(selectedTools.filter(t => t.id !== tool.id))
    } else {
      onSelectTools([...selectedTools, tool])
    }
  }

  return (
    <DropdownMenu open={isOpen} onOpenChange={setIsOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          ref={triggerRef}
          className="flex w-full items-center justify-between"
          variant="ghost"
        >
          <div>{selectedTools.length} tools selected</div>
          <IconChevronDown />
        </Button>
      </DropdownMenuTrigger>

      <DropdownMenuContent
        style={{ width: triggerRef.current?.offsetWidth }}
        className="space-y-2 p-2"
        align="start"
      >
        <Input
          ref={inputRef}
          placeholder="Search tools..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        {availableTools
          .filter(t => t.name.toLowerCase().includes(search.toLowerCase()))
          .map(tool => (
            <div
              key={tool.id}
              className="flex cursor-pointer items-center justify-between py-1"
              onClick={() => toggleTool(tool)}
            >
              <div className="flex items-center space-x-2">
                <IconBolt size={20} />
                <span>{tool.name}</span>
              </div>
              {selectedTools.some(t => t.id === tool.id) && (
                <IconCircleCheckFilled size={20} />
              )}
            </div>
          ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
