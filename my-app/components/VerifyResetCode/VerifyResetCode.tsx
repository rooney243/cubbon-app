"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { AuthCard } from "@/components/auth/AuthCard"
import { AuthHeader } from "@/components/auth/AuthHeader"
import { OtpInput } from "@/components/auth/OtpInput"
import { AuthButton } from "@/components/auth/AuthButton"

export default function VerifyResetCode() {
  const [code, setCode] = useState("")
  const [error, setError] = useState("")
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
        title="Verify reset code"
        description="Enter the 6-digit code sent to your email."
      />
      <div className="space-y-5">
        <OtpInput value={code} onChange={(value) => { setCode(value); setError("") }} error={error} />
        <AuthButton type="button" onClick={verify} disabled={code.length !== 6}>
          Verify code
        </AuthButton>
        <button
          type="button"
          onClick={resend}
          disabled={seconds > 0}
          className="block w-full text-center text-sm font-medium underline-offset-4 disabled:cursor-not-allowed disabled:text-muted-foreground"
        >
          {seconds > 0 ? `Resend code in 00:${seconds.toString().padStart(2, "0")}` : "Resend code"}
        </button>
        <p className="text-center text-sm text-muted-foreground">
          <Link
            href="/forgot-password"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Back to forgot password
          </Link>
        </p>
      </div>
    </AuthCard>
  )
}
