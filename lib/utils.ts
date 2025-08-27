import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatDate(input: string | number | Date): string {
  const date = new Date(input)
  // Use fixed timezone (UTC) to avoid server/client locale differences during hydration
  const yyyy = date.getUTCFullYear()
  const monthNames = [
    "January","February","March","April","May","June","July","August","September","October","November","December"
  ]
  const month = monthNames[date.getUTCMonth()]
  const day = date.getUTCDate()
  return `${month} ${day}, ${yyyy}`
}

export function getMediaTypeFromDataURL(dataURL: string): string | null {
  const matches = dataURL.match(/^data:([A-Za-z-+\/]+);base64/)
  return matches ? matches[1] : null
}

export function getBase64FromDataURL(dataURL: string): string | null {
  const matches = dataURL.match(/^data:[A-Za-z-+\/]+;base64,(.*)$/)
  return matches ? matches[1] : null
}
