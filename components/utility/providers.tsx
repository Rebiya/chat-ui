"use client"

import { TooltipProvider } from "@/components/ui/tooltip"
import { ThemeProvider as NextThemesProvider } from "next-themes"
import type { ThemeProviderProps } from "next-themes"
import { FC } from "react"
import { ChatbotUIProvider } from "@/context/context"

export const Providers: FC<ThemeProviderProps> = ({ children, ...props }) => {
  return (
    <NextThemesProvider {...props}>
      <ChatbotUIProvider>
        <TooltipProvider>{children}</TooltipProvider>
      </ChatbotUIProvider>
    </NextThemesProvider>
  )
}
