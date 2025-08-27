import { redirect } from "next/navigation"

export default function SignInRedirect() {
  // Default to English locale
  redirect("/en/login")
} 