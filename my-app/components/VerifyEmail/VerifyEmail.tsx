"use client"

import { useEffect, useState } from "react"
import { CheckCircle2 } from "lucide-react"
import { AuthCard } from "@/components/auth/AuthCard"
import { AuthHeader } from "@/components/auth/AuthHeader"
import { OtpInput } from "@/components/auth/OtpInput"
import { AuthButton } from "@/components/auth/AuthButton"

export default function VerifyEmail() {
  const [code, setCode] = useState("")
  const [error, setError] = useState("")
  const [success, setSuccess] = useState(false)
  const [seconds, setSeconds] = useState(30)

  useEffect(() => {
    if (seconds <= 0) return
    const timer = window.setInterval(() => {
      setSeconds((value) => value - 1)
    }, 1000)
    return () => window.clearInterval(timer)
  }, [seconds])

  const verify = () => {
    if (!/^\d{6}$/.test(code)) {
      setError("Enter the complete 6-digit code.")
      return
    }
    setError("")
    setSuccess(true)
  }

  const resend = () => {
    if (seconds > 0) return
    setCode("")
    setError("")
    setSeconds(30)
  }

  return (
    <AuthCard>
      <AuthHeader
        title="Verify your email"
        description="We sent a 6-digit verification code to your email address."
      />
      {success ? (
        <div className="space-y-5 text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-secondary">
            <CheckCircle2 className="size-6" />
          </div>
          <div>
            <p className="font-medium">Email verified</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Your email address has been confirmed.
            </p>
          </div>
        </div>
      ) : (
        <div className="space-y-5">
          <OtpInput value={code} onChange={setCode} error={error} />
          <AuthButton type="button" onClick={verify} disabled={code.length !== 6}>
            Verify email
          </AuthButton>
          <button
            type="button"
            onClick={resend}
            disabled={seconds > 0}
            className="block w-full text-center text-sm font-medium underline-offset-4 disabled:cursor-not-allowed disabled:text-muted-foreground disabled:no-underline"
          >
            {seconds > 0 ? `Resend code in 00:${seconds.toString().padStart(2, "0")}` : "Resend verification code"}
          </button>
        </div>
      )}
    </AuthCard>
  )
}
