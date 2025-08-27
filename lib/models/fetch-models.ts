import { LLM, LLMID, OpenRouterLLM } from "@/types"
import { toast } from "sonner"
import { LLM_LIST_MAP } from "./llm/llm-list"

/**
 * Fetch hosted models based on available API keys in environment variables
 */
export const fetchHostedModels = async () => {
  try {
    const providers = ["google", "anthropic", "mistral", "groq", "perplexity"]

    // Decide between Azure and OpenAI
    if (process.env.NEXT_PUBLIC_AZURE_OPENAI_API_KEY) {
      providers.push("azure")
    } else if (process.env.NEXT_PUBLIC_OPENAI_API_KEY) {
      providers.push("openai")
    }

    let modelsToAdd: LLM[] = []

    for (const provider of providers) {
      const hasKey =
        (provider === "google" && process.env.NEXT_PUBLIC_GOOGLE_GEMINI_API_KEY) ||
        (provider === "azure" && process.env.NEXT_PUBLIC_AZURE_OPENAI_API_KEY) ||
        (provider === "openai" && process.env.NEXT_PUBLIC_OPENAI_API_KEY) ||
        (provider === "anthropic" && process.env.NEXT_PUBLIC_ANTHROPIC_API_KEY) ||
        (provider === "mistral" && process.env.NEXT_PUBLIC_MISTRAL_API_KEY) ||
        (provider === "groq" && process.env.NEXT_PUBLIC_GROQ_API_KEY) ||
        (provider === "perplexity" && process.env.NEXT_PUBLIC_PERPLEXITY_API_KEY)

      if (hasKey) {
        const models = LLM_LIST_MAP[provider]
        if (Array.isArray(models)) {
          modelsToAdd.push(...models)
        }
      }
    }

    return {
      hostedModels: modelsToAdd
    }
  } catch (error) {
    console.warn("Error fetching hosted models: " + error)
    return { hostedModels: [] }
  }
}

/**
 * Fetch Ollama models
 */
export const fetchOllamaModels = async () => {
  try {
    const url = process.env.NEXT_PUBLIC_OLLAMA_URL + "/api/tags"
    if (!url) throw new Error("OLLAMA URL not defined")

    const response = await fetch(url)
    if (!response.ok) throw new Error(`Ollama server is not responding.`)

    const data = await response.json()

    const localModels: LLM[] = data.models.map((model: any) => ({
      modelId: model.name as LLMID,
      modelName: model.name,
      provider: "ollama",
      hostedId: model.name,
      platformLink: "https://ollama.ai/library",
      imageInput: false
    }))

    return localModels
  } catch (error) {
    console.warn("Error fetching Ollama models: " + error)
    return []
  }
}

/**
 * Fetch OpenRouter models
 */
export const fetchOpenRouterModels = async () => {
  try {
    const response = await fetch("https://openrouter.ai/api/v1/models")
    if (!response.ok) throw new Error(`OpenRouter server is not responding.`)

    const { data } = await response.json()

    const openRouterModels = data.map(
      (model: { id: string; name: string; context_length: number }): OpenRouterLLM => ({
        modelId: model.id as LLMID,
        modelName: model.id,
        provider: "openrouter",
        hostedId: model.name,
        platformLink: "https://openrouter.dev",
        imageInput: false,
        maxContext: model.context_length
      })
    )

    return openRouterModels
  } catch (error) {
    console.error("Error fetching Open Router models: " + error)
    toast.error("Error fetching Open Router models: " + error)
    return []
  }
}
