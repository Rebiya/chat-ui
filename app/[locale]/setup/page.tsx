"use client"
import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useState } from "react"
import { APIStep } from "../../../components/setup/api-step"
import { FinishStep } from "../../../components/setup/finish-step"
import { ProfileStep } from "../../../components/setup/profile-step"
import {
  SETUP_STEP_COUNT,
  StepContainer
} from "../../../components/setup/step-container"

// Frontend-only profile type
interface Profile {
  id: string
  user_id: string
  username: string
  display_name: string | null
  has_onboarded: boolean
  openai_api_key: string | null
  openai_organization_id: string | null
  anthropic_api_key: string | null
  google_gemini_api_key: string | null
  mistral_api_key: string | null
  groq_api_key: string | null
  perplexity_api_key: string | null
  openrouter_api_key: string | null
  use_azure_openai: boolean
  azure_openai_api_key: string | null
  azure_openai_endpoint: string | null
  azure_openai_35_turbo_id: string | null
  azure_openai_45_turbo_id: string | null
  azure_openai_45_vision_id: string | null
  azure_openai_embeddings_id: string | null
}

export default function SetupPage() {
  const router = useRouter()

  const [loading, setLoading] = useState(false) // No backend loading needed
  const [currentStep, setCurrentStep] = useState(1)

  // Profile data stored in localStorage
  const [profile, setProfile] = useState<Profile | null>(() => {
    if (typeof window !== "undefined") {
      const savedProfile = localStorage.getItem("chatbot-ui-profile")
      return savedProfile ? JSON.parse(savedProfile) : null
    }
    return null
  })

  // Profile Step
  const [displayName, setDisplayName] = useState("")
  const [username, setUsername] = useState(profile?.username || "")
  const [usernameAvailable, setUsernameAvailable] = useState(true)

  // API Step
  const [useAzureOpenai, setUseAzureOpenai] = useState(false)
  const [openaiAPIKey, setOpenaiAPIKey] = useState("")
  const [openaiOrgID, setOpenaiOrgID] = useState("")
  const [azureOpenaiAPIKey, setAzureOpenaiAPIKey] = useState("")
  const [azureOpenaiEndpoint, setAzureOpenaiEndpoint] = useState("")
  const [azureOpenai35TurboID, setAzureOpenai35TurboID] = useState("")
  const [azureOpenai45TurboID, setAzureOpenai45TurboID] = useState("")
  const [azureOpenai45VisionID, setAzureOpenai45VisionID] = useState("")
  const [azureOpenaiEmbeddingsID, setAzureOpenaiEmbeddingsID] = useState("")
  const [anthropicAPIKey, setAnthropicAPIKey] = useState("")
  const [googleGeminiAPIKey, setGoogleGeminiAPIKey] = useState("")
  const [mistralAPIKey, setMistralAPIKey] = useState("")
  const [groqAPIKey, setGroqAPIKey] = useState("")
  const [perplexityAPIKey, setPerplexityAPIKey] = useState("")
  const [openrouterAPIKey, setOpenrouterAPIKey] = useState("")

  // Check if user has already onboarded
  useEffect(() => {
    if (typeof window !== "undefined") {
      const hasOnboarded = localStorage.getItem("chatbot-ui-has-onboarded")
      if (hasOnboarded === "true") {
        router.push("/chat")
      } else {
        setLoading(false)
      }
    }
  }, [router])

  const handleShouldProceed = (proceed: boolean) => {
    if (proceed) {
      if (currentStep === SETUP_STEP_COUNT) {
        handleSaveSetupSetting()
      } else {
        setCurrentStep(currentStep + 1)
      }
    } else {
      setCurrentStep(currentStep - 1)
    }
  }

  const handleSaveSetupSetting = async () => {
    // Create profile data for localStorage
    const profileData: Profile = {
      id: "local-profile",
      user_id: "local-user",
      username,
      display_name: displayName,
      has_onboarded: true,
      openai_api_key: openaiAPIKey || null,
      openai_organization_id: openaiOrgID || null,
      anthropic_api_key: anthropicAPIKey || null,
      google_gemini_api_key: googleGeminiAPIKey || null,
      mistral_api_key: mistralAPIKey || null,
      groq_api_key: groqAPIKey || null,
      perplexity_api_key: perplexityAPIKey || null,
      openrouter_api_key: openrouterAPIKey || null,
      use_azure_openai: useAzureOpenai,
      azure_openai_api_key: azureOpenaiAPIKey || null,
      azure_openai_endpoint: azureOpenaiEndpoint || null,
      azure_openai_35_turbo_id: azureOpenai35TurboID || null,
      azure_openai_45_turbo_id: azureOpenai45TurboID || null,
      azure_openai_45_vision_id: azureOpenai45VisionID || null,
      azure_openai_embeddings_id: azureOpenaiEmbeddingsID || null
    }

    // Save to localStorage
    localStorage.setItem("chatbot-ui-profile", JSON.stringify(profileData))
    localStorage.setItem("chatbot-ui-has-onboarded", "true")
    
    // Save API keys separately for easy access
    const apiKeys = {
      openai: openaiAPIKey,
      azure: azureOpenaiAPIKey,
      anthropic: anthropicAPIKey,
      google: googleGeminiAPIKey,
      mistral: mistralAPIKey,
      groq: groqAPIKey,
      perplexity: perplexityAPIKey,
      openrouter: openrouterAPIKey
    }
    localStorage.setItem("chatbot-ui-api-keys", JSON.stringify(apiKeys))

    setProfile(profileData)
    router.push("/chat")
  }

  const renderStep = (stepNum: number) => {
    switch (stepNum) {
      // Profile Step
      case 1:
        return (
          <StepContainer
            stepDescription="Let's create your profile."
            stepNum={currentStep}
            stepTitle="Welcome to Chatbot UI"
            onShouldProceed={handleShouldProceed}
            showNextButton={!!(username && usernameAvailable)}
            showBackButton={false}
          >
            <ProfileStep
              username={username}
              usernameAvailable={usernameAvailable}
              displayName={displayName}
              onUsernameAvailableChange={setUsernameAvailable}
              onUsernameChange={setUsername}
              onDisplayNameChange={setDisplayName}
            />
          </StepContainer>
        )

      // API Step (optional)
      case 2:
        return (
          <StepContainer
            stepDescription="Enter API keys for each service you'd like to use."
            stepNum={currentStep}
            stepTitle="Set API Keys (optional)"
            onShouldProceed={handleShouldProceed}
            showNextButton={true}
            showBackButton={true}
          >
            <APIStep
              openaiAPIKey={openaiAPIKey}
              openaiOrgID={openaiOrgID}
              azureOpenaiAPIKey={azureOpenaiAPIKey}
              azureOpenaiEndpoint={azureOpenaiEndpoint}
              azureOpenai35TurboID={azureOpenai35TurboID}
              azureOpenai45TurboID={azureOpenai45TurboID}
              azureOpenai45VisionID={azureOpenai45VisionID}
              azureOpenaiEmbeddingsID={azureOpenaiEmbeddingsID}
              anthropicAPIKey={anthropicAPIKey}
              googleGeminiAPIKey={googleGeminiAPIKey}
              mistralAPIKey={mistralAPIKey}
              groqAPIKey={groqAPIKey}
              perplexityAPIKey={perplexityAPIKey}
              useAzureOpenai={useAzureOpenai}
              onOpenaiAPIKeyChange={setOpenaiAPIKey}
              onOpenaiOrgIDChange={setOpenaiOrgID}
              onAzureOpenaiAPIKeyChange={setAzureOpenaiAPIKey}
              onAzureOpenaiEndpointChange={setAzureOpenaiEndpoint}
              onAzureOpenai35TurboIDChange={setAzureOpenai35TurboID}
              onAzureOpenai45TurboIDChange={setAzureOpenai45TurboID}
              onAzureOpenai45VisionIDChange={setAzureOpenai45VisionID}
              onAzureOpenaiEmbeddingsIDChange={setAzureOpenaiEmbeddingsID}
              onAnthropicAPIKeyChange={setAnthropicAPIKey}
              onGoogleGeminiAPIKeyChange={setGoogleGeminiAPIKey}
              onMistralAPIKeyChange={setMistralAPIKey}
              onGroqAPIKeyChange={setGroqAPIKey}
              onPerplexityAPIKeyChange={setPerplexityAPIKey}
              onUseAzureOpenaiChange={setUseAzureOpenai}
              openrouterAPIKey={openrouterAPIKey}
              onOpenrouterAPIKeyChange={setOpenrouterAPIKey}
            />
          </StepContainer>
        )

      // Finish Step
      case 3:
        return (
          <StepContainer
            stepDescription="You are all set up!"
            stepNum={currentStep}
            stepTitle="Setup Complete"
            onShouldProceed={handleShouldProceed}
            showNextButton={true}
            showBackButton={true}
          >
            <FinishStep displayName={displayName} />
          </StepContainer>
        )
      default:
        return null
    }
  }

  if (loading) {
    return (
      <div className="flex h-full items-center justify-center">
        <div className="text-lg">Loading...</div>
      </div>
    )
  }

  return (
    <div className="flex h-full items-center justify-center">
      {renderStep(currentStep)}
    </div>
  )
}