'use client'

import { UsersRound, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { useRouter } from "next/navigation"

interface teamProps{
  
  id:string,
  name:string,
  _count:{
    users:number
  },
  code:string,
  users:{
    image:string,
    name:string,
    id:string
  }


}



const TeamCard = ({ team }: { team: teamProps }) => {
  const router = useRouter()

  return (
    <Card>
      <CardContent className=" sm:p-5">
        {/* Mobile */}
{/* Mobile */}
<div className="flex items-start gap-4 sm:hidden">
  <div className="mt-1 flex size-16 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
    <UsersRound className="size-9" />
  </div>

  <div className="flex min-w-0 flex-1 flex-col">
    <h3 className="truncate font-semibold">{team.name}</h3>

    <p className="mt-1 text-sm text-muted-foreground">
      {team._count.users} Members
    </p>

    <div className="mt-3 flex justify-end">
      <Button
        onClick={() => router.push(`/team/${team.id}`)}
        variant="outline"
        size="sm"
      >
        View Team
        <ArrowRight className="ml-2 size-4" />
      </Button>
    </div>
  </div>
</div>

        {/* Desktop */}
        <div className="hidden sm:block">
          <div className="flex flex-col items-center text-center">
            <div className="flex size-12 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
              <UsersRound className="size-6" />
            </div>

            <h3 className="mt-3 text-lg font-semibold">{team.name}</h3>

            <p className="mt-1 text-sm text-muted-foreground">
              {team._count.users} Members
            </p>
          </div>

          <div className="mt-5">
            <Button
              onClick={() => router.push(`/team/${team.id}`)}
              variant="outline"
              className="w-full"
            >
              View Team
              <ArrowRight className="ml-2 size-4" />
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

export default TeamCard