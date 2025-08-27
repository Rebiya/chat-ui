"use client"

import { FC, useState } from "react"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { TextareaAutosize } from "@/components/ui/textarea-autosize"
import { validateOpenAPI } from "@/lib/openapi-conversion"
import { IconBolt } from "@tabler/icons-react"
import { SidebarItem } from "../all/sidebar-display-item"

interface ToolItemProps {
  tool: {
    id: string
    name: string
    description: string
    url?: string
    custom_headers?: string
    schema?: string
  }
}

export const ToolItem: FC<ToolItemProps> = ({ tool }) => {
  const [name, setName] = useState(tool.name)
  const [isTyping, setIsTyping] = useState(false)
  const [description, setDescription] = useState(tool.description)
  const [url, setUrl] = useState(tool.url || "")
  const [customHeaders, setCustomHeaders] = useState(tool.custom_headers || "")
  const [schema, setSchema] = useState(tool.schema || "")
  const [schemaError, setSchemaError] = useState("")

  return (
    <SidebarItem
      item={tool}
      isTyping={isTyping}
      contentType="tools"
      icon={<IconBolt size={30} />}
      updateState={{
        name,
        description,
        url,
        custom_headers: customHeaders,
        schema
      }}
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
                  const parsedSchema = JSON.parse(value)
                  validateOpenAPI(parsedSchema)
                    .then(() => setSchemaError(""))
                    .catch(error => setSchemaError(error.message))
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
    />
  )
}
