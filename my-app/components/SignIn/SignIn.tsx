"use client"

import Link from "next/link"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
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
import { PasswordInput } from "@/components/auth/PasswordInput"
import { authClient } from "@/lib/auth-client"
import { toast } from "sonner"

const signInSchema = z.object({
  email: z
    .string()
    .trim()
    .min(1, "Email is required.")
    .email("Enter a valid email address."),
  password: z
    .string()
    .min(1, "Password is required.")
    .min(8, "Password must be at least 8 characters long."),
})

type SignInForm = z.infer<typeof signInSchema>

export function FieldInput() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignInForm>({
    resolver: zodResolver(signInSchema),
  })

  const onSubmit = async  (data: SignInForm) => {
    const { error } = await authClient.signIn.email({
    email: data.email,
    password: data.password,
      callbackURL: "http://localhost:3000/dashboard",
    })
    
    if (error) {
      toast.error(error.message || "Failed to sign in .")
      return
    }
    
    
    toast.success("Signed in successfully!")
    
  }

  return (
    <AuthCard>
      <AuthHeader
        title="Welcome back"
        description="Sign in to continue to your account."
      />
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
                Enter the email address for your account.
              </FieldDescription>
            </Field>

            <Field data-invalid={!!errors.password}>
              <FieldLabel htmlFor="password">Password</FieldLabel>
              <PasswordInput
                id="password"
                placeholder="••••••••"
                aria-invalid={!!errors.password}
                {...register("password")}
              />
              <FieldError errors={[errors.password]} />
              <FieldDescription>
                Must be at least 8 characters long.
              </FieldDescription>
            </Field>

            <div className="flex justify-end">
              <Link
                href="/forgot-password"
                className="text-sm font-medium underline-offset-4 hover:underline"
              >
                Forgot password?
              </Link>
            </div>

            <AuthButton type="submit" loading={isSubmitting}>
              Sign in
            </AuthButton>

            <p className="text-center text-sm text-muted-foreground">
              Don&apos;t have an account?{" "}
              <Link
                href="/register"
                className="font-medium text-foreground underline underline-offset-4"
              >
                Create account
              </Link>
            </p>
          </FieldGroup>
        </FieldSet>
      </form>
    </AuthCard>
  )
}

export default FieldInput
