export function AuthHeader({
  title,
  description,
}: {
  title: string
  description: string
}) {
  return (
    <header className="mb-6 space-y-1.5 text-center">
      <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
      <p className="text-sm leading-relaxed text-muted-foreground">
        {description}
      </p>
    </header>
  )
}
