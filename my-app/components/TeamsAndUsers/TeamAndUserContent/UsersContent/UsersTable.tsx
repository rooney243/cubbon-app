import { MoreHorizontal } from "lucide-react"

import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

const users = [
  {
    id: 1,
    name: "Rooney Hasan",
    email: "rooney@example.com",
    team: "IT Team",
    role: "Admin",
    status: "Active",
  },
  {
    id: 2,
    name: "Sara Mohammed",
    email: "sara@example.com",
    team: "Finance Team",
    role: "User",
    status: "Active",
  },
  {
    id: 3,
    name: "Omar Khaled",
    email: "omar@example.com",
    team: "Operations Team",
    role: "User",
    status: "Inactive",
  },
]

const UsersTable = () => {
return (
  <>
    {/* Desktop */}
    <div className="hidden rounded-md border md:block">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>User</TableHead>
            <TableHead>Email</TableHead>
            <TableHead>Team</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Status</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {users.map((user) => (
            <TableRow key={user.id}>
              <TableCell>
                <div className="flex items-center gap-3">
                  <Avatar className="size-9">
                    <AvatarFallback>
                      {user.name.split(" ").map((word) => word[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <span className="font-medium">{user.name}</span>
                </div>
              </TableCell>

              <TableCell className="text-muted-foreground">{user.email}</TableCell>
              <TableCell>{user.team}</TableCell>

              <TableCell>
                <Badge variant={user.role === "Admin" ? "default" : "secondary"}>
                  {user.role}
                </Badge>
              </TableCell>

              <TableCell>
                <Badge variant={user.status === "Active" ? "outline" : "secondary"}>
                  {user.status}
                </Badge>
              </TableCell>

              <TableCell className="text-right">
                <Button variant="ghost" size="icon">
                  <MoreHorizontal className="size-4" />
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>

{/* Mobile */}
<div className="rounded-md border md:hidden">
  {users.map((user, index) => (
    <div
      key={user.id}
      className={`flex items-center justify-between gap-3 p-3 ${
        index !== users.length - 1 ? "border-b" : ""
      }`}
    >
      <div className="flex min-w-0 items-center gap-3">
        <Avatar className="size-10 shrink-0">
          <AvatarFallback>
            {user.name.split(" ").map((word) => word[0]).join("")}
          </AvatarFallback>
        </Avatar>

        <span className="truncate text-sm font-medium">
          {user.name}
        </span>
      </div>

      <div className="flex shrink-0 items-center gap-2">
        <Badge variant={user.status === "Active" ? "outline" : "secondary"}>
          {user.status}
        </Badge>

        <Button variant="ghost" size="icon">
          <MoreHorizontal className="size-4" />
        </Button>
      </div>
    </div>
  ))}
</div>

  </>
)
}

export default UsersTable