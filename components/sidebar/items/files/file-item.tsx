"use client"

import { FC, useState } from "react"
import { SidebarItem } from "../all/sidebar-display-item"
import { FileIcon } from "@/components/ui/file-icon"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

interface FileItemProps {
  file: {
    id: string
    name: string
    description: string
    type: string
    size: number
    tokens: number
    file_path: string
  }
}

export const FileItem: FC<FileItemProps> = ({ file }) => {
  const [name, setName] = useState(file.name)
  const [description, setDescription] = useState(file.description)
  const [isTyping, setIsTyping] = useState(false)

  const getLinkAndView = () => {
    // frontend-only: open file path (assuming local/public link)
    window.open(file.file_path, "_blank")
  }

  return (
    <SidebarItem
      item={file}
      isTyping={isTyping}
      contentType="files"
      icon={<FileIcon type={file.type} size={30} />}
      updateState={{ name, description }}
      renderInputs={() => (
        <>
          <div
            className="cursor-pointer underline hover:opacity-50"
            onClick={getLinkAndView}
          >
            View {file.name}
          </div>

          <div className="flex flex-col justify-between">
            <div>{file.type}</div>
            <div>{formatFileSize(file.size)}</div>
            <div>{new Intl.NumberFormat('en-US').format(file.tokens)} tokens</div>
          </div>

          <div className="space-y-1">
            <Label>Name</Label>
            <Input
              placeholder="File name..."
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>

          <div className="space-y-1">
            <Label>Description</Label>
            <Input
              placeholder="File description..."
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
          </div>
        </>
      )}
    />
  )
}

export const formatFileSize = (sizeInBytes: number): string => {
  let size = sizeInBytes
  let unit = "bytes"

  if (size >= 1024) {
    size /= 1024
    unit = "KB"
  }
  if (size >= 1024) {
    size /= 1024
    unit = "MB"
  }
  if (size >= 1024) {
    size /= 1024
    unit = "GB"
  }

  return `${size.toFixed(2)} ${unit}`
}
