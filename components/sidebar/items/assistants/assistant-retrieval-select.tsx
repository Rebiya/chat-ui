"use client"

import { FC, useRef, useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu"
import { FileIcon } from "lucide-react"
import { IconBooks, IconChevronDown, IconCircleCheckFilled } from "@tabler/icons-react"

import { FileItem, CollectionItem } from "./assistant-item"

interface AssistantRetrievalSelectProps {
  availableFiles: FileItem[]
  availableCollections: CollectionItem[]
  selectedFiles: FileItem[]
  selectedCollections: CollectionItem[]
  onSelectFiles: (files: FileItem[]) => void
  onSelectCollections: (collections: CollectionItem[]) => void
}

export const AssistantRetrievalSelect: FC<AssistantRetrievalSelectProps> = ({
  availableFiles,
  availableCollections,
  selectedFiles,
  selectedCollections,
  onSelectFiles,
  onSelectCollections
}) => {
  const inputRef = useRef<HTMLInputElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  const [isOpen, setIsOpen] = useState(false)
  const [search, setSearch] = useState("")

  useEffect(() => {
    if (isOpen) setTimeout(() => inputRef.current?.focus(), 100)
  }, [isOpen])

  const handleFileToggle = (file: FileItem) => {
    if (selectedFiles.find(f => f.id === file.id)) {
      onSelectFiles(selectedFiles.filter(f => f.id !== file.id))
    } else {
      onSelectFiles([...selectedFiles, file])
    }
  }

  const handleCollectionToggle = (col: CollectionItem) => {
    if (selectedCollections.find(c => c.id === col.id)) {
      onSelectCollections(selectedCollections.filter(c => c.id !== col.id))
    } else {
      onSelectCollections([...selectedCollections, col])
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
          <div>{selectedFiles.length + selectedCollections.length} selected</div>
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
          placeholder="Search..."
          value={search}
          onChange={e => setSearch(e.target.value)}
        />

        {availableFiles
          .filter(f => f.name.toLowerCase().includes(search.toLowerCase()))
          .map(file => (
            <div
              key={file.id}
              className="flex cursor-pointer items-center justify-between py-1"
              onClick={() => handleFileToggle(file)}
            >
              <div className="flex items-center space-x-2">
                <FileIcon size={20} />
                <span>{file.name}</span>
              </div>
              {selectedFiles.some(f => f.id === file.id) && (
                <IconCircleCheckFilled size={20} />
              )}
            </div>
          ))}

        {availableCollections
          .filter(c => c.name.toLowerCase().includes(search.toLowerCase()))
          .map(col => (
            <div
              key={col.id}
              className="flex cursor-pointer items-center justify-between py-1"
              onClick={() => handleCollectionToggle(col)}
            >
              <div className="flex items-center space-x-2">
                <IconBooks size={20} />
                <span>{col.name}</span>
              </div>
              {selectedCollections.some(c => c.id === col.id) && (
                <IconCircleCheckFilled size={20} />
              )}
            </div>
          ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
