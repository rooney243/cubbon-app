import { cn } from "cn"

export function AuthCard({
  className,
  children,
}: {
  className?: string
  children: React.ReactNode
}) {
  return (
    <main className="flex min-h-svh items-center justify-center px-4 py-10">
      <div
        className={cn(
          "w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-sm sm:p-8",
          className
        )}
      >
        {children}
      </div>
    </main>
  )
}
