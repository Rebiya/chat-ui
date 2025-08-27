"use client"

import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { IconCircleCheckFilled, IconCircleXFilled, IconLoader2 } from "@tabler/icons-react"
import { FC, useCallback, useState } from "react"
import { LimitDisplay } from "../ui/limit-display"
import { toast } from "sonner"

interface ProfileStepProps {
  username: string
  usernameAvailable: boolean
  displayName: string
  onUsernameAvailableChange: (isAvailable: boolean) => void
  onUsernameChange: (username: string) => void
  onDisplayNameChange: (name: string) => void
  usernameMin?: number
  usernameMax?: number
  displayNameMax?: number
}

export const ProfileStep: FC<ProfileStepProps> = ({
  username,
  usernameAvailable,
  displayName,
  onUsernameAvailableChange,
  onUsernameChange,
  onDisplayNameChange,
  usernameMin = 3,
  usernameMax = 20,
  displayNameMax = 50
}) => {
  const [loading, setLoading] = useState(false)

  // generic debounce
  const debounce = (func: (...args: any[]) => void, wait: number) => {
    let timeout: NodeJS.Timeout | null
    return (...args: any[]) => {
      if (timeout) clearTimeout(timeout)
      timeout = setTimeout(() => func(...args), wait)
    }
  }

  const checkUsernameAvailability = useCallback(
    debounce(async (username: string) => {
      if (!username) return

      if (username.length < usernameMin || username.length > usernameMax) {
        onUsernameAvailableChange(false)
        return
      }

      const usernameRegex = /^[a-zA-Z0-9_]+$/
      if (!usernameRegex.test(username)) {
        onUsernameAvailableChange(false)
        toast.error("Username must be letters, numbers, or underscores only.")
        return
      }

      // Example: simulate API call
      setLoading(true)
      await new Promise(r => setTimeout(r, 600))
      const isAvailable = Math.random() > 0.5 // fake availability
      onUsernameAvailableChange(isAvailable)
      setLoading(false)
    }, 500),
    []
  )

  return (
    <>
      <div className="space-y-1">
        <div className="flex items-center space-x-2">
          <Label>Username</Label>
          <div className="text-xs">
            {usernameAvailable ? (
              <div className="text-green-500">AVAILABLE</div>
            ) : (
              <div className="text-red-500">UNAVAILABLE</div>
            )}
          </div>
        </div>

        <div className="relative">
          <Input
            className="pr-10"
            placeholder="username"
            value={username}
            onChange={e => {
              onUsernameChange(e.target.value)
              checkUsernameAvailability(e.target.value)
            }}
            minLength={usernameMin}
            maxLength={usernameMax}
          />
          <div className="absolute inset-y-0 right-0 flex items-center pr-3">
            {loading ? (
              <IconLoader2 className="animate-spin" />
            ) : usernameAvailable ? (
              <IconCircleCheckFilled className="text-green-500" />
            ) : (
              <IconCircleXFilled className="text-red-500" />
            )}
          </div>
        </div>

        <LimitDisplay used={username.length} limit={usernameMax} />
      </div>

      <div className="space-y-1">
        <Label>Chat Display Name</Label>
        <Input
          placeholder="Your Name"
          value={displayName}
          onChange={e => onDisplayNameChange(e.target.value)}
          maxLength={displayNameMax}
        />
        <LimitDisplay used={displayName.length} limit={displayNameMax} />
      </div>
    </>
  )
}
