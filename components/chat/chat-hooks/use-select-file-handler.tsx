import { useChatbotUIContext } from "@/context/context"
import mammoth from "mammoth"
import { useEffect, useState } from "react"
import { toast } from "sonner"

export const ACCEPTED_FILE_TYPES = [
  "text/csv",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  "application/json",
  "text/markdown",
  "application/pdf",
  "text/plain"
].join(",")

export const useSelectFileHandler = () => {
  const {
    chatSettings,
    setNewMessageImages,
    setNewMessageFiles,
    setShowFilesDisplay,
    setUseRetrieval
  } = useChatbotUIContext()

  const [filesToAccept, setFilesToAccept] = useState(ACCEPTED_FILE_TYPES)

  useEffect(() => {
    const model = chatSettings?.model
    setFilesToAccept(
      model ? `${ACCEPTED_FILE_TYPES}${model.includes("image") ? ",image/*" : ""}` : ACCEPTED_FILE_TYPES
    )
  }, [chatSettings?.model])

  const handleSelectDeviceFile = async (file: File) => {
    if (!chatSettings) return

    setShowFilesDisplay(true)
    setUseRetrieval(true)

    let simplifiedFileType = file.type.split("/")[1]
    const reader = new FileReader()

    if (file.type.includes("image")) {
      reader.readAsDataURL(file)
    } else if (ACCEPTED_FILE_TYPES.split(",").includes(file.type)) {
      if (simplifiedFileType.includes("vnd.adobe.pdf")) simplifiedFileType = "pdf"
      else if (simplifiedFileType.includes("vnd.openxmlformats-officedocument.wordprocessingml.document")) 
        simplifiedFileType = "docx"

      setNewMessageFiles(prev => [
        ...prev,
        { id: "loading", name: file.name, type: simplifiedFileType, file }
      ])

      // Handle DOCX files
      if (file.type.includes("vnd.openxmlformats-officedocument.wordprocessingml.document")) {
        const arrayBuffer = await file.arrayBuffer()
        const result = await mammoth.extractRawText({ arrayBuffer })

        setNewMessageFiles(prev =>
          prev.map(item =>
            item.id === "loading"
              ? { id: "temp-docx", name: file.name, type: "docx", file, content: result.value }
              : item
          )
        )
        return
      } else {
        file.type.includes("pdf") ? reader.readAsArrayBuffer(file) : reader.readAsText(file)
      }
    } else {
      throw new Error("Unsupported file type")
    }

    reader.onloadend = async () => {
      try {
        if (file.type.includes("image")) {
          const imageUrl = URL.createObjectURL(file)
          setNewMessageImages(prev => [
            ...prev,
            { messageId: "temp", path: "", base64: reader.result, url: imageUrl, file }
          ])
        } else {
          // For other file types, just update newMessageFiles with content
          setNewMessageFiles(prev =>
            prev.map(item =>
              item.id === "loading"
                ? { id: "temp-file", name: file.name, type: simplifiedFileType, file, content: reader.result }
                : item
            )
          )
        }
      } catch (error: any) {
        toast.error("Failed to process file. " + error?.message, { duration: 10000 })
        setNewMessageImages(prev => prev.filter(img => img.messageId !== "temp"))
        setNewMessageFiles(prev => prev.filter(file => !["loading", "temp-file", "temp-docx"].includes(file.id)))
      }
    }
  }

  return {
    handleSelectDeviceFile,
    filesToAccept
  }
}
   