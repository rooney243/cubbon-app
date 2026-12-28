'use client'

import { Badge } from "@/components/ui/badge"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useRouter } from "next/navigation"
import UsersTableSkeleton from "./UsersTableSkeleton"
interface UsersTableProps{
  loading:boolean,
  users:{
    id:string,
    name:string,
    team:{
      id:string,
      name:string,
      code:string
    }|null,
    role:string,
    banned:boolean
  }[]
}
const UsersTable = ({loading, users }:UsersTableProps) => {
  const router=useRouter()
console.log(users);

    if (loading) return <UsersTableSkeleton />
  return (
    <>
      {/* Desktop */}
      <div className="hidden rounded-md border md:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Team</TableHead>
              <TableHead>Role</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell>
                  <button
                    onClick={() => router.push(`team-and-users/user/${user.id}`)}
                    className="font-medium hover:underline"
                  >
                    {user.name}
                  </button>
                </TableCell>

                <TableCell>
                  {user.team?.name ?? "-"}
                </TableCell>

                <TableCell>
                  <Badge variant={user.role === "admin" ? "default" : "secondary"}>
                    {user.role}
                  </Badge>
                </TableCell>

                <TableCell>
                  <Badge variant={!user.banned ? "outline" : "secondary"}>
                    {!user.banned ? "Active" : "Banned"}
                  </Badge>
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
            <button
                    onClick={() => router.push(`team-and-users/user/${user.id}`)}
              className="truncate text-sm font-medium hover:underline"
            >
              {user.name}
            </button>

            <div className="flex shrink-0 items-center gap-2">
              <Badge variant={!user.banned ? "outline" : "secondary"}>
                {!user.banned ? "Active" : "Banned"}
              </Badge>

             
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

export default UsersTable