import {   UsersRound } from "lucide-react"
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
import RemoveMember from "./RemoveMember"
import Link from "next/link"

interface teamTableProps{
  members:{
   id:string,
   name:string,
   email:string
   image:string,
   banned:boolean,
   banExpires:Date | null,
   banReason:string | null,
   role:string 
  }[]
}
const TeamTable = ({members}:teamTableProps) => {
  

if (members.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-lg border py-12 text-center">
        <UsersRound className="mb-3 size-10 text-muted-foreground" />

        <h3 className="font-semibold">No members found</h3>

        <p className="mt-1 text-sm text-muted-foreground">
          There are no members in this team yet.
        </p>
      </div>
    )
  }

  return (

    
    <>
    
      {/* Desktop */}
      <div className="hidden rounded-lg border md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Member</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {members.map((member) => (
              <TableRow key={member.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    
                    <span className="font-medium">
                      <Link href={`/team-and-users/user/${member.id}`}>
                      {member.name}
                      </Link>
                      </span>
                  </div>
                </TableCell>

                <TableCell className="text-muted-foreground">
                  {member.email}
                </TableCell>


                <TableCell>
                  <Badge variant={!member.banned  ? "default" : "secondary"}>
                    {!member.banned ? 'Active' :'Banned'}
                  </Badge>
                </TableCell>

                <TableCell>
                  <div className="flex justify-end gap-1">
                    
                                 <RemoveMember userId={member.id}  />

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
                <p className="truncate text-sm font-medium">
                  <Link href={`/team-and-users/user/${member.id}`}>
                      {member.name}
                  </Link>
                </p>
                <p className="text-xs text-muted-foreground">{member.email}</p>
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2">
              <Badge variant={!member.banned  ? "default" : "secondary"}>
                    {!member.banned ? 'Active' :'Banned'}
              </Badge>

              <RemoveMember userId={member.id}  />
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default TeamTable