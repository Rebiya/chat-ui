"use client"

import { Dashboard } from "@/components/ui/dashboard"
import { ReactNode, useState, useEffect } from "react"
import Loading from "../loading"

interface WorkspaceLayoutProps {
  children: ReactNode
}

export default function WorkspaceLayout({ children }: WorkspaceLayoutProps) {
  const [loading, setLoading] = useState(true)

  // Simulate loading state on mount (frontend-only)
  useEffect(() => {
    const timer = setTimeout(() => setLoading(false), 500)
    return () => clearTimeout(timer)
  }, [])

  if (loading) {
    return <Loading />
  }

  return <Dashboard>{children}</Dashboard>
}
