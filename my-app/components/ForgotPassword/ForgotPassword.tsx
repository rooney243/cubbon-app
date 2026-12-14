"use client"

import { useState } from "react"
import Link from "next/link"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { CheckCircle2 } from "lucide-react"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field"
import { AuthCard } from "@/components/auth/AuthCard"
import { AuthHeader } from "@/components/auth/AuthHeader"
import { AuthInput } from "@/components/auth/AuthInput"
import { AuthButton } from "@/components/auth/AuthButton"

const forgotPasswordSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .email("Enter a valid email address."),
})

type ForgotPasswordForm = z.infer<typeof forgotPasswordSchema>

export default function ForgotPassword() {
  const [sent, setSent] = useState(false)
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordForm>({
    resolver: zodResolver(forgotPasswordSchema),
  })

  const onSubmit = (data: ForgotPasswordForm) => {
    void data
    setSent(true)
  }

  return (
    <AuthCard>
      <AuthHeader
        title="Forgot password?"
        description="Enter your email and we will send you a verification code."
      />
      {sent ? (
        <div className="space-y-5 text-center">
          <div className="mx-auto flex size-12 items-center justify-center rounded-full bg-secondary">
            <CheckCircle2 className="size-6" />
          </div>
          <div>
            <p className="font-medium">Verification code sent</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Check your email for the reset code.
            </p>
          </div>
          <AuthButton type="button" onClick={() => setSent(false)}>
            Send again
          </AuthButton>
          <Link
            href="/verify-reset-code"
            className="block text-sm font-medium underline underline-offset-4"
          >
            Enter verification code
          </Link>
        </div>
      ) : (
        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldSet>
            <FieldGroup>
              <Field data-invalid={!!errors.email}>
                <FieldLabel htmlFor="email">Email</FieldLabel>
                <AuthInput
                  id="email"
                  type="email"
                  placeholder="name@example.com"
                  aria-invalid={!!errors.email}
                  {...register("email")}
                />
                <FieldError errors={[errors.email]} />
                <FieldDescription>
                  Use the email address associated with your account.
                </FieldDescription>
              </Field>

              <AuthButton type="submit" loading={isSubmitting}>
                Send verification code
              </AuthButton>

              <p className="text-center text-sm text-muted-foreground">
                Remember your password?{" "}
                <Link
                  href="/login"
                  className="font-medium text-foreground underline underline-offset-4"
                >
                  Sign in
                </Link>
              </p>
            </FieldGroup>
          </FieldSet>
        </form>
      )}
    </AuthCard>
  )
}
