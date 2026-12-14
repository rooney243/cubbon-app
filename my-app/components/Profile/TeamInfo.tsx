import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { getSession } from "@/actions/get-session"

const team = {
  name: "Development Team",
  role: "Admin",
}

export default   async function TeamInfo() {
   
   const data=await getSession()
 

    
  return (
    <Card>
      <CardHeader>
        <CardTitle>Team Information</CardTitle>
        <CardDescription>Team membership details</CardDescription>
      </CardHeader>

      <CardContent className="grid gap-6 sm:grid-cols-2">
        <div className="space-y-1">
          <CardDescription>Team Name</CardDescription>
          <p className="text-sm font-medium">{team.name}</p>
        </div>

        <div className="space-y-2">
          <CardDescription>Role</CardDescription>
          <Badge variant={data?.user.role === "admin" ? "default" : "secondary"}>
            {data?.user.role === "admin" ? "Admin" : "Member"}
          </Badge>
        </div>
      </CardContent>
    </Card>
  )
}