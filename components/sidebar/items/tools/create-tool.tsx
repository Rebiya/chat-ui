"use client"

import { FC, useState } from "react"
import { SidebarCreateItem } from "@/components/sidebar/items/all/sidebar-create-item"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { TextareaAutosize } from "@/components/ui/textarea-autosize"
import { validateOpenAPI } from "@/lib/openapi-conversion"
import { useChatbotUIContext } from "@/context/context"

interface CreateToolProps {
  isOpen: boolean
  onOpenChange: (isOpen: boolean) => void
}

export const CreateTool: FC<CreateToolProps> = ({ isOpen, onOpenChange }) => {
  const { tools, setTools } = useChatbotUIContext() // Using your hook

  const [name, setName] = useState("")
  const [description, setDescription] = useState("")
  const [customHeaders, setCustomHeaders] = useState("")
  const [schema, setSchema] = useState("")
  const [schemaError, setSchemaError] = useState("")
  const [isTyping, setIsTyping] = useState(false)

  return (
    <SidebarCreateItem
      contentType="tools"
      createState={{
        id: Date.now().toString(), // Frontend-only unique ID
        name,
        description,
        custom_headers: customHeaders,
        schema
      }}
      isOpen={isOpen}
      isTyping={isTyping}
      renderInputs={() => (
        <>
          {/* Name */}
          <div className="space-y-1">
            <Label>Name</Label>
            <Input
              placeholder="Tool name..."
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>

          {/* Description */}
          <div className="space-y-1">
            <Label>Description</Label>
            <Input
              placeholder="Tool description..."
              value={description}
              onChange={e => setDescription(e.target.value)}
            />
          </div>

          {/* Custom Headers */}
          <div className="space-y-1">
            <Label>Custom Headers</Label>
            <TextareaAutosize
              placeholder={`{"X-api-key": "1234567890"}`}
              value={customHeaders}
              onValueChange={setCustomHeaders}
              minRows={1}
            />
          </div>

          {/* Schema */}
          <div className="space-y-1">
            <Label>Schema</Label>
            <TextareaAutosize
              placeholder={`{
  "openapi": "3.1.0",
  "info": { "title": "Tool API", "version": "v1.0.0" },
  "paths": {}
}`}
              value={schema}
              onValueChange={value => {
                setSchema(value)
                try {
                  const parsed = JSON.parse(value)
                  validateOpenAPI(parsed)
                    .then(() => setSchemaError(""))
                    .catch(err => setSchemaError(err.message))
                } catch {
                  setSchemaError("Invalid JSON format")
                }
              }}
              minRows={15}
            />
            {schemaError && <div className="text-xs text-red-500">{schemaError}</div>}
          </div>
        </>
      )}
      onOpenChange={onOpenChange}
    />
  )
}
