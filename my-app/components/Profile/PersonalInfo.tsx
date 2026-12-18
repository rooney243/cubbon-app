import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import EditProfileDialog from "./EditProfileDialog"
import { getSession } from "@/actions/get-session"


export default async function PersonalInfo() {
const data =await getSession()

console.log(data?.user);


  return (
    <Card>
      <CardHeader>
        <CardTitle>Personal Information</CardTitle>
        <CardDescription>Personal account details</CardDescription>
      </CardHeader>

      <CardContent className="flex items-center gap-4">
        <Avatar className="size-16">
          <AvatarFallback className="text-lg font-semibold">
             {data?.user.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase()}
          </AvatarFallback>
        </Avatar>

        <div className="space-y-1">
          <CardTitle>{data?.user.name}</CardTitle>
          <CardDescription>{data?.user.email}</CardDescription>
        </div>
        <EditProfileDialog />
      </CardContent>

      <Separator />

      <CardContent className="grid gap-6 pt-6 sm:grid-cols-2">
        <div className="space-y-1">
          <CardDescription>Full Name</CardDescription>
          <p className="text-sm font-medium">{data?.user.name}</p>
        </div>

        <div className="space-y-1">
          <CardDescription>Email Address</CardDescription>
          <p className="text-sm font-medium">{data?.user.email}</p>
        </div>
      </CardContent>
    </Card>
  )
}