"use client"

import {
  InputOTP,
  InputOTPGroup,
  InputOTPSlot,
} from "@/components/ui/input-otp"

export function OtpInput({
  value,
  onChange,
  error,
}: {
  value: string
  onChange: (value: string) => void
  error?: string
}) {
  return (
    <div>
      <InputOTP
        maxLength={6}
        value={value}
        onChange={onChange}
        containerClassName="justify-center"
      >
        <InputOTPGroup>
          {Array.from({ length: 6 }).map((_, index) => (
            <InputOTPSlot
              key={index}
              index={index}
              className="size-12 border-y border-r text-base first:rounded-l-lg last:rounded-r-lg sm:size-14"
              aria-invalid={!!error}
            />
          ))}
        </InputOTPGroup>
      </InputOTP>
      {error && <p className="mt-2 text-center text-sm text-destructive">{error}</p>}
    </div>
  )
}
