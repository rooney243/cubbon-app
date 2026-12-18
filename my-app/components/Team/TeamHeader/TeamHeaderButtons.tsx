import { Button } from '@/components/ui/button'
import { Pencil, Plus } from 'lucide-react'

const TeamHeaderButtons = () => {
  return (
    <div className="flex items-center gap-2">
      <Button variant="outline">
        <Plus className="size-4" />
        Add Member
      </Button>

      <Button variant="secondary">
        <Pencil className="size-4" />
        Edit Team
      </Button>
    </div>
  )
}

export default TeamHeaderButtons