import { Pencil, Trash } from "lucide-react"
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

const members = [
  {
    id: 1,
    name: "Rooney Hasan",
    email: "rooney@example.com",
    role: "Admin",
    status: "Active",
  },
  {
    id: 2,
    name: "Sara Mohammed",
    email: "sara@example.com",
    role: "User",
    status: "Active",
  },
  {
    id: 3,
    name: "Omar Khaled",
    email: "omar@example.com",
    role: "User",
    status: "Inactive",
  },
]

const TeamTable = () => {
  return (
    <>
      {/* Desktop */}
      <div className="hidden rounded-lg border md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Member</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {members.map((member) => (
              <TableRow key={member.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback>
                        {member.name.split(" ").map((word) => word[0]).join("")}
                      </AvatarFallback>
                    </Avatar>
                    <span className="font-medium">{member.name}</span>
                  </div>
                </TableCell>

                <TableCell className="text-muted-foreground">
                  {member.email}
                </TableCell>

                <TableCell>{member.role}</TableCell>

                <TableCell>
                  <Badge variant={member.status === "Active" ? "default" : "secondary"}>
                    {member.status}
                  </Badge>
                </TableCell>

                <TableCell>
                  <div className="flex justify-end gap-1">
                    <Button variant="ghost" size="icon">
                      <Pencil className="size-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive">
                      <Trash className="size-4" />
                    </Button>
                  </div>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Mobile */}
      <div className="rounded-lg border md:hidden">
        {members.map((member, index) => (
          <div
            key={member.id}
            className={`flex items-center justify-between gap-3 p-3 ${
              index !== members.length - 1 ? "border-b" : ""
            }`}
          >
            <div className="flex min-w-0 items-center gap-3">
              <Avatar className="size-10 shrink-0">
                <AvatarFallback>
                  {member.name.split(" ").map((word) => word[0]).join("")}
                </AvatarFallback>
              </Avatar>

              <div className="min-w-0">
                <p className="truncate text-sm font-medium">{member.name}</p>
                <p className="text-xs text-muted-foreground">{member.role}</p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <Badge variant={member.status === "Active" ? "default" : "secondary"}>
                {member.status}
              </Badge>

               <Button variant={"destructive"}>
                    <Trash className=" size-4" />
                  </Button>
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default TeamTable