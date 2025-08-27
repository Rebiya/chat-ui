"use client"

import { fetchOpenRouterModels } from "@/lib/models/fetch-models"
import { LLM_LIST_MAP } from "@/lib/models/llm/llm-list"
import { cn } from "@/lib/utils"
import { OpenRouterLLM } from "@/types"
import {
  IconFileDownload,
  IconUser
} from "@tabler/icons-react"
import { useRouter } from "next/navigation"
import { FC, useRef, useState } from "react"
import { toast } from "sonner"
import { SIDEBAR_ICON_SIZE } from "../sidebar/sidebar-switcher"
import { Button } from "../ui/button"
import { Input } from "../ui/input"
import { Label } from "../ui/label"
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger
} from "../ui/sheet"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs"
import { WithTooltip } from "../ui/with-tooltip"
import { ThemeSwitcher } from "./theme-switcher"
import { useChatbotUIContext } from "@/context/context"

interface ProfileSettingsProps {}

export const ProfileSettings: FC<ProfileSettingsProps> = ({}) => {
  const {
    setModels,
    setAvailableOpenRouterModels,
    availableOpenRouterModels
  } = useChatbotUIContext()

  const router = useRouter()
  const buttonRef = useRef<HTMLButtonElement>(null)
  const [isOpen, setIsOpen] = useState(false)

  // 🔑 API Key states (local only)
  const [useAzureOpenai, setUseAzureOpenai] = useState(false)
  const [openaiAPIKey, setOpenaiAPIKey] = useState("")
  const [azureOpenaiAPIKey, setAzureOpenaiAPIKey] = useState("")
  const [anthropicAPIKey, setAnthropicAPIKey] = useState("")
  const [googleGeminiAPIKey, setGoogleGeminiAPIKey] = useState("")
  const [mistralAPIKey, setMistralAPIKey] = useState("")
  const [groqAPIKey, setGroqAPIKey] = useState("")
  const [perplexityAPIKey, setPerplexityAPIKey] = useState("")
  const [openrouterAPIKey, setOpenrouterAPIKey] = useState("")

  const handleSave = async () => {
    toast.success("API Keys saved locally!")

    const providers = [
      "openai",
      "google",
      "azure",
      "anthropic",
      "mistral",
      "groq",
      "perplexity",
      "openrouter"
    ]

    providers.forEach(async provider => {
      let hasApiKey = false
      let models = LLM_LIST_MAP[provider]

      switch (provider) {
        case "openai":
          hasApiKey = !!openaiAPIKey
          break
        case "azure":
          hasApiKey = !!azureOpenaiAPIKey
          break
        case "anthropic":
          hasApiKey = !!anthropicAPIKey
          break
        case "google":
          hasApiKey = !!googleGeminiAPIKey
          break
        case "mistral":
          hasApiKey = !!mistralAPIKey
          break
        case "groq":
          hasApiKey = !!groqAPIKey
          break
        case "perplexity":
          hasApiKey = !!perplexityAPIKey
          break
        case "openrouter":
          hasApiKey = !!openrouterAPIKey
          break
      }

      if (provider === "openrouter") {
        if (hasApiKey) {
          const openrouterModels: OpenRouterLLM[] = await fetchOpenRouterModels()
          setAvailableOpenRouterModels(prev => {
            const newModels = openrouterModels.filter(
              model => !prev.some(prevModel => prevModel.modelId === model.modelId)
            )
            return [...prev, ...newModels]
          })
        } else {
          setAvailableOpenRouterModels([])
        }
      } else {
        if (hasApiKey && Array.isArray(models)) {
          setModels(prev => {
            const newModels = models.filter(
              model => !prev.some(prevModel => prevModel.modelId === model.modelId)
            )
            return [...prev, ...newModels]
          })
        } else if (!hasApiKey && Array.isArray(models)) {
          setModels(prev =>
            prev.filter(model => !models.includes(model))
          )
        }
      }
    })

    setIsOpen(false)
  }

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        <Button size="icon" variant="ghost">
          <IconUser size={SIDEBAR_ICON_SIZE} />
        </Button>
      </SheetTrigger>

      <SheetContent className="flex flex-col justify-between" side="left">
        <div className="grow overflow-auto">
          <SheetHeader>
            <SheetTitle className="flex items-center justify-between space-x-2">
              <div>User Settings</div>
            </SheetTitle>
          </SheetHeader>

          <Tabs defaultValue="keys">
            <TabsList className="mt-4 grid w-full grid-cols-1">
              <TabsTrigger value="keys">API Keys</TabsTrigger>
            </TabsList>

            <TabsContent className="mt-4 space-y-4" value="keys">
              {/* OpenAI + Azure */}
              <div className="mt-5 space-y-2">
                <Label className="flex items-center">
                  {useAzureOpenai ? "Azure OpenAI API Key" : "OpenAI API Key"}
                  <Button
                    className={cn("h-[18px] w-[150px] text-[11px]", "ml-3")}
                    onClick={() => setUseAzureOpenai(!useAzureOpenai)}
                  >
                    {useAzureOpenai
                      ? "Switch To Standard OpenAI"
                      : "Switch To Azure OpenAI"}
                  </Button>
                </Label>

                {useAzureOpenai ? (
                  <Input
                    placeholder="Azure OpenAI API Key"
                    type="password"
                    value={azureOpenaiAPIKey}
                    onChange={e => setAzureOpenaiAPIKey(e.target.value)}
                  />
                ) : (
                  <Input
                    placeholder="OpenAI API Key"
                    type="password"
                    value={openaiAPIKey}
                    onChange={e => setOpenaiAPIKey(e.target.value)}
                  />
                )}
              </div>

              {/* Other providers */}
              {([
                ["Anthropic", anthropicAPIKey, setAnthropicAPIKey],
                ["Google Gemini", googleGeminiAPIKey, setGoogleGeminiAPIKey],
                ["Mistral", mistralAPIKey, setMistralAPIKey],
                ["Groq", groqAPIKey, setGroqAPIKey],
                ["Perplexity", perplexityAPIKey, setPerplexityAPIKey],
                ["OpenRouter", openrouterAPIKey, setOpenrouterAPIKey]
              ] as [string, string, React.Dispatch<React.SetStateAction<string>>][]).map(([label, value, setter]) => (
                <div className="space-y-1" key={label}>
                  <Label>{label} API Key</Label>
                  <Input
                    placeholder={`${label} API Key`}
                    type="password"
                    value={value}
                    onChange={e => setter(e.target.value)}
                  />
                </div>
              ))}
            </TabsContent>
          </Tabs>
        </div>

        <div className="mt-6 flex items-center">
          <div className="flex items-center space-x-1">
            <ThemeSwitcher />
            <WithTooltip
              display={<div>Download Chatbot UI 1.0 data as JSON</div>}
              trigger={
                <IconFileDownload
                  className="cursor-pointer hover:opacity-50"
                  size={32}
                />
              }
            />
          </div>

          <div className="ml-auto space-x-2">
            <Button variant="ghost" onClick={() => setIsOpen(false)}>
              Cancel
            </Button>
            <Button ref={buttonRef} onClick={handleSave}>
              Save
            </Button>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
