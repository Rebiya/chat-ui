"use client"

import { useChatbotUIContext } from "@/context/context"
import { IconUpload, IconX } from "@tabler/icons-react"
import { FC, useRef, useState } from "react"
import { toast } from "sonner"
import { SIDEBAR_ICON_SIZE } from "../sidebar/sidebar-switcher"
import { Badge } from "../ui/badge"
import { Button } from "../ui/button"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader
} from "../ui/dialog"
import { Input } from "../ui/input"

interface ImportProps {}

export const Import: FC<ImportProps> = ({}) => {
  const {
    setChatMessages,
    setPresets,
    setChatFiles,
    setAssistants,
    setTools
  } = useChatbotUIContext()

  const inputRef = useRef<HTMLInputElement>(null)
  const buttonRef = useRef<HTMLButtonElement>(null)

  const [isOpen, setIsOpen] = useState(false)
  const [importList, setImportList] = useState<Array<Record<string, any>>>([])
  const [importCounts, setImportCounts] = useState<{
    chats: number
    presets: number
    files: number
    assistants: number
    tools: number
  }>({
    chats: 0,
    presets: 0,
    files: 0,
    assistants: 0,
    tools: 0
  })

  const stateUpdateFunctions: Record<string, Function> = {
    chats: setChatMessages,
    presets: setPresets,
    files: setChatFiles,
    assistants: setAssistants,
    tools: setTools
  }

  const handleSelectFiles = async (e: any) => {
    const filePromises = Array.from(e.target.files).map(file => {
      return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = event => {
          try {
            const data = JSON.parse(event.target?.result as string)
            resolve(Array.isArray(data) ? data : [data])
          } catch (error) {
            reject(error)
          }
        }
        reader.readAsText(file as Blob)
      })
    })

    try {
      const results = await Promise.all(filePromises)
      const flatResults = results.flat()
      let uniqueResults: Array<Record<string, any>> = []
      setImportList(prevState => {
        const newState = [...prevState, ...flatResults]
        uniqueResults = Array.from(
          new Set(newState.map(item => JSON.stringify(item)))
        ).map(item => JSON.parse(item))
        return uniqueResults
      })

      setImportCounts(prevCounts => {
        const countTypes = ["chats", "presets", "files", "assistants", "tools"]
        const newCounts: any = { ...prevCounts }
        countTypes.forEach(type => {
          newCounts[type] = uniqueResults.filter(
            item => item.contentType === type
          ).length
        })
        return newCounts
      })
    } catch (error) {
      console.error(error)
      toast.error("Error parsing JSON file")
    }
  }

  const handleRemoveItem = (item: any) => {
    setImportList(prev => prev.filter(prevItem => prevItem !== item))

    setImportCounts(prev => {
      const newCounts: any = { ...prev }
      if (item.contentType && newCounts[item.contentType] > 0) {
        newCounts[item.contentType] -= 1
      }
      return newCounts
    })
  }

  const handleCancel = () => {
    setImportList([])
    setImportCounts({
      chats: 0,
      presets: 0,
      files: 0,
      assistants: 0,
      tools: 0
    })
    setIsOpen(false)
  }

  const handleSaveData = () => {
    if (importList.length === 0) return

    // Group items by type
    const saveData: Record<string, any[]> = {
      chats: [],
      presets: [],
      files: [],
      assistants: [],
      tools: []
    }

    importList.forEach(item => {
      const { contentType, ...rest } = item
      if (saveData[contentType]) {
        saveData[contentType].push(rest)
      }
    })

    // Push into context state
    Object.keys(saveData).forEach(key => {
      const typedKey = key as keyof typeof stateUpdateFunctions
      if (saveData[typedKey].length > 0) {
        stateUpdateFunctions[typedKey]((prev: any[]) => [
          ...prev,
          ...saveData[typedKey]
        ])
      }
    })

    toast.success("Data imported successfully!")

    setImportList([])
    setImportCounts({
      chats: 0,
      presets: 0,
      files: 0,
      assistants: 0,
      tools: 0
    })
    setIsOpen(false)
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      buttonRef.current?.click()
    }
  }

  return (
    <>
      <IconUpload
        className="cursor-pointer hover:opacity-50"
        size={SIDEBAR_ICON_SIZE}
        onClick={() => setIsOpen(true)}
      />

      {isOpen && (
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogContent
            className="max-w-[600px] space-y-4"
            onKeyDown={handleKeyDown}
          >
            <DialogHeader>
              <div className="text-2xl font-bold">Import Data</div>
              <DialogDescription>
                Import data from a JSON file(s).
              </DialogDescription>
            </DialogHeader>

            <div className="max-w-[560px] space-y-4">
              <div className="space-y-1">
                {importList.map((item, index) => (
                  <div key={index} className="flex space-x-2">
                    <Button className="shrink-0" variant="ghost" size="icon">
                      <IconX
                        className="cursor-pointer hover:opacity-50"
                        onClick={() => handleRemoveItem(item)}
                      />
                    </Button>
                    <div className="flex items-center space-x-2 truncate">
                      <Badge>
                        {item.contentType?.slice(0, -1).toUpperCase() ||
                          "ITEM"}
                      </Badge>
                      <div className="truncate">{item.name || "Unnamed"}</div>
                    </div>
                  </div>
                ))}
              </div>

              {Object.entries(importCounts).map(([key, value]) =>
                value > 0 ? <div key={key}>{`${key}: ${value}`}</div> : null
              )}

              <Input
                className="mt-4"
                ref={inputRef}
                type="file"
                onChange={handleSelectFiles}
                accept=".json"
                multiple
              />
            </div>

            <DialogFooter>
              <Button variant="ghost" onClick={handleCancel}>
                Cancel
              </Button>
              <Button
                ref={buttonRef}
                onClick={handleSaveData}
                disabled={importList.length === 0}
              >
                Save Data
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      )}
    </>
  )
}
