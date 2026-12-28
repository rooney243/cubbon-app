
import TeamCard from "./TeamCard"
import { useEffect, useState } from "react"
import { toast } from "sonner"
import CreateTeamDialog from "./createTeamDialog"
import TeamsSkeleton from "./TeamsSkeleton"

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
const TeamsContent = () => {

const[loading,setLoading]=useState(false)
const[teams,setTeams]=useState<teamProps[]>([])
useEffect(() => {

  console.log(teams);
  
    async function loadTodos() {
      setLoading(true)

      try {
        const res = await fetch('${process.env.NEXT_PUBLIC_API_URL}/api/team',{
          credentials:'include'
        })

        const data=await res.json()
        
        setTeams(data.teams)

      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Failed to load todos"
        )
      } finally {
        setLoading(false)
      }
    }

    loadTodos()
  }, [])

  if (loading) {
  return (
    <TeamsSkeleton/>
  )
}else 
  return (
    <section className="space-y-5">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">All Teams</h3>
          <p className="text-sm text-muted-foreground">
            Manage and organize your teams
          </p>
        </div>

        <CreateTeamDialog  />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {teams?.map((team) => (
          <TeamCard
            key={team.id}
            team={team}
          />
        ))}
      </div>
    </section>
  )
}

export default TeamsContent