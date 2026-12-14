import { ComponentProps } from "react"
import { Input } from "@/components/ui/input"
import { cn } from "cn"

export function AuthInput({
  className,
  ...props
}: ComponentProps<typeof Input>) {
  return <Input className={cn("h-10", className)} {...props} />
}
