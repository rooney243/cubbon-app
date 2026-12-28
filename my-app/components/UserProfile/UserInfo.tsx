import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { User, Mail, CalendarDays, ShieldCheck } from "lucide-react"
interface UserInfoType{
  user:{
    id:string,
    name:string,
    email:string,
    role:string,
    createdAt:Date,
    emailVerified:boolean,
    team:{
  id:string,
  name:string,
  code:string
}
  }
}
const UserInfo = ({ user }:UserInfoType) => {
  const details = [
    {
      label: "Full Name",
      value: user?.name || "—",
      icon: User,
    },
    {
      label: "Email Address",
      value: user?.email || "—",
      icon: Mail,
    },
    {
      label: "Joined Date",
      value: user?.createdAt
        ? new Date(user.createdAt).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
          })
        : "—",
      icon: CalendarDays,
    },
    {
      label: "Email Verification",
      value: user?.emailVerified ? "Verified" : "Not Verified",
      icon: ShieldCheck,
    },
  ]

  return (
    <Card>
      <CardHeader>
        <CardTitle className="text-base">Account Information</CardTitle>
      </CardHeader>

      <CardContent className="grid gap-6 sm:grid-cols-2">
        {details.map((item) => (
          <div key={item.label} className="flex min-w-0 items-start gap-3">
            <div className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-muted">
              <item.icon className="size-4 text-muted-foreground" />
            </div>

            <div className="min-w-0 space-y-1">
              <p className="text-xs font-medium text-muted-foreground">
                {item.label}
              </p>

              <p className="wrap-words text-sm font-medium">
                {item.value}
              </p>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

export default UserInfo