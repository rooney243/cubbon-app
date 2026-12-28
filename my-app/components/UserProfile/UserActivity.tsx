import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { CalendarDays, Clock, LogIn } from "lucide-react"

const UserActivity = () => {
  const activity = [
    { label: "Account Created", value: "Dec 12, 2026", icon: CalendarDays },
    { label: "Last Login", value: "Dec 24, 2026", icon: LogIn },
    { label: "Account Age", value: "12 Days", icon: Clock },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Account Activity</CardTitle>
      </CardHeader>

      <CardContent className="space-y-5">
        {activity.map((item) => (
          <div key={item.label} className="flex items-center gap-3">
            <div className="rounded-lg bg-muted p-2">
              <item.icon className="size-4 text-muted-foreground" />
            </div>

            <div className="min-w-0">
              <p className="text-xs text-muted-foreground">{item.label}</p>
              <p className="text-sm font-medium">{item.value}</p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

export default UserActivity