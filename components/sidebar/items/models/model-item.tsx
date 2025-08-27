"use client"

import { FC, useState } from "react"
import { SidebarItem } from "../all/sidebar-display-item"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { IconSparkles } from "@tabler/icons-react"
import { useChatbotUIContext } from "@/context/context"

interface ModelItemProps {
  model: any // Frontend-only, no Supabase type
}

export const ModelItem: FC<ModelItemProps> = ({ model }) => {
  const { /* optional context usage */ } = useChatbotUIContext()

  const [isTyping, setIsTyping] = useState(false)
  const [name, setName] = useState(model.name)
  const [modelId, setModelId] = useState(model.model_id)
  const [baseUrl, setBaseUrl] = useState(model.base_url)
  const [apiKey, setApiKey] = useState(model.api_key)
  const [description, setDescription] = useState(model.description)
  const [contextLength, setContextLength] = useState(model.context_length)

  return (
    <SidebarItem
      item={model}
      isTyping={isTyping}
      contentType="models"
      icon={<IconSparkles height={30} width={30} />}
      updateState={{
        name,
        model_id: modelId,
        base_url: baseUrl,
        api_key: apiKey,
        description,
        context_length: contextLength
      }}
      renderInputs={() => (
        <>
          <div className="space-y-1">
            <Label>Name</Label>
            <Input
              placeholder="Model name..."
              value={name}
              onChange={e => setName(e.target.value)}
            />
          </div>

          <div className="space-y-1">
            <Label>Model ID</Label>
            <Input
              placeholder="Model ID..."
              value={modelId}
              onChange={e => setModelId(e.target.value)}
            />
          </div>

          <div className="space-y-1">
            <Label>Base URL</Label>
            <Input
              placeholder="Base URL..."
              value={baseUrl}
              onChange={e => setBaseUrl(e.target.value)}
            />
            <div className="pt-1 text-xs italic">
              Your API must be compatible with the OpenAI SDK.
            </div>
          </div>

          <div className="space-y-1">
            <Label>API Key</Label>
            <Input
              type="password"
              placeholder="API Key..."
              value={apiKey}
              onChange={e => setApiKey(e.target.value)}
            />
          </div>

          <div className="space-y-1">
            <Label>Max Context Length</Label>
            <Input
              type="number"
              placeholder="4096"
              min={0}
              value={contextLength}
              onChange={e => setContextLength(parseInt(e.target.value))}
            />
          </div>
        </>
      )}
    />
  )
}
