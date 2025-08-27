"use client"

import { ChangePassword } from "@/components/utility/change-password"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export default function ChangePasswordPage() {
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  useEffect(() => {
    // Client-side authentication check would go here
    // This would typically involve checking localStorage, cookies, or an API call
    const checkAuth = async () => {
      try {
        // Example: Check if user is authenticated by looking for a token
        const token = localStorage.getItem("auth_token") // Or check cookies
        if (!token) {
          router.push("/login")
        } else {
          setLoading(false)
        }
      } catch (error) {
        console.error("Auth check failed:", error)
        router.push("/login")
      }
    }

    checkAuth()
  }, [router])

  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-gray-900"></div>
      </div>
    )
  }

  return <ChangePassword />
}