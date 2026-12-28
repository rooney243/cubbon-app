'use client'

import { useState } from 'react'
import { toast } from 'sonner'
import {
  Dialog, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Pencil } from 'lucide-react'

interface Props {
  teamId: string
  name: string
}

export default function EditTeamDialog({ teamId, name }: Props) {
  const [open, setOpen] = useState(false)
  const [value, setValue] = useState(name)
  const [loading, setLoading] = useState(false)

  async function handleSave() {
    if (!value.trim() || value.trim() === name) return

    setLoading(true)

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/team/${teamId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({ name: value.trim() }),
      })

      const data = await res.json()
      if (!res.ok) throw new Error(data.message)

      toast.success('Team name updated')
      setOpen(false)
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
  render={
    <Button variant="ghost" size="icon">
      <Pencil className="size-4" />
    </Button>
  }
/>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Team Name</DialogTitle>
        </DialogHeader>

        <Input
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Team name"
        />


        <DialogFooter>
        <Button variant={'ghost'} >cancel</Button>

                        <Button variant={'outline'} onClick={handleSave} >
          {loading ? 'Saving...' : 'Save Changes'}
        </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}