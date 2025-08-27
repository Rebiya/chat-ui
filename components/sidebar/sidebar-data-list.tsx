import React, { FC, useRef, useState, useEffect } from "react"
import type { JSX } from "react"
import { cn } from "@/lib/utils"
import { Separator } from "../ui/separator"
import { useChatbotUIContext } from "@/context/context"

export interface DataItem {
  id: string
  name: string
  folderId?: string
}

export interface Folder {
  id: string
  name: string
}

interface SidebarDataListProps {
  data: DataItem[]
  folders?: Folder[]
  renderItem: (item: DataItem) => JSX.Element
}

export const SidebarDataList: FC<SidebarDataListProps> = ({
  data,
  folders = [],
  renderItem
}) => {
  // ...rest of your existing component code
  useChatbotUIContext() // only use state you actually have
 // only use state you actually have

  const divRef = useRef<HTMLDivElement>(null)
  const [isOverflowing, setIsOverflowing] = useState(false)
  const [isDragOver, setIsDragOver] = useState(false)

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragOver(true)
  }

  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  const handleDragStart = (e: React.DragEvent<HTMLDivElement>, id: string) => {
    e.dataTransfer.setData("text/plain", id)
  }

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
  }

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragOver(false)
  }

  useEffect(() => {
    if (divRef.current) {
      setIsOverflowing(divRef.current.scrollHeight > divRef.current.clientHeight)
    }
  }, [data])

  const dataWithFolders = data.filter(item => item.folderId)
  const dataWithoutFolders = data.filter(item => !item.folderId)

  return (
    <>
      <div
        ref={divRef}
        className="mt-2 flex flex-col overflow-auto"
        onDrop={handleDrop}
      >
        {data.length === 0 && (
          <div className="flex grow flex-col items-center justify-center">
            <div className="text-muted-foreground p-8 text-lg italic">
              No items.
            </div>
          </div>
        )}

        {(dataWithFolders.length > 0 || dataWithoutFolders.length > 0) && (
          <div
            className={`h-full ${isOverflowing ? "w-[calc(100%-8px)]" : "w-full"} space-y-2 pt-2 ${isOverflowing ? "mr-2" : ""}`}
          >
            {folders.map(folder => (
              <div key={folder.id}>
                <div className="font-bold">{folder.name}</div>
                <div className={cn("flex flex-col space-y-1")}>
                  {dataWithFolders
                    .filter(item => item.folderId === folder.id)
                    .map(item => (
                      <div
                        key={item.id}
                        draggable
                        onDragStart={e => handleDragStart(e, item.id)}
                      >
                        {renderItem(item)}
                      </div>
                    ))}
                </div>
              </div>
            ))}

            {folders.length > 0 && <Separator />}

            <div
              className={cn("flex grow flex-col", isDragOver && "bg-accent")}
              onDrop={handleDrop}
              onDragEnter={handleDragEnter}
              onDragLeave={handleDragLeave}
              onDragOver={handleDragOver}
            >
              {dataWithoutFolders.map(item => (
                <div
                  key={item.id}
                  draggable
                  onDragStart={e => handleDragStart(e, item.id)}
                >
                  {renderItem(item)}
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      <div
        className={cn("flex grow", isDragOver && "bg-accent")}
        onDrop={handleDrop}
        onDragEnter={handleDragEnter}
        onDragLeave={handleDragLeave}
        onDragOver={handleDragOver}
      />
    </>
  )
}
