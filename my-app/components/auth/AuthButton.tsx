import { ComponentProps } from "react"
import { Button } from "@/components/ui/button"

export function AuthButton({
  children,
  loading,
  ...props
}: ComponentProps<typeof Button> & { loading?: boolean }) {
  return (
    <Button className="h-10 w-full" disabled={loading || props.disabled} {...props}>
      {loading ? "Please wait..." : children}
    </Button>
  )
}
