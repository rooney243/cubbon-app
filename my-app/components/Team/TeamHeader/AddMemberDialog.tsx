'use client'

import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger,
} from '@/components/ui/dialog'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Plus } from 'lucide-react'
import Link from 'next/link'

interface User {
  id: string
  name: string
  email: string
}

interface Props {
  teamId: string
}

export default function AddMemberDialog({ teamId }: Props) {
  const [search, setSearch] = useState('')
  const [users, setUsers] = useState<User[]>([])
  const [loading, setLoading] = useState(false)
  const [adding, setAdding] = useState<string | null>(null)
useEffect(() => {

  const controller = new AbortController()

  const timer = setTimeout(async () => {
    setLoading(true)

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/user/users?search=${encodeURIComponent(search)}&excludeTeamId=${teamId}`,
        {
          credentials: 'include',
          signal: controller.signal,
        }
      )

      const data = await res.json()
      if (!res.ok) throw new Error(data.message)

      setUsers(data.users ?? [])
    } catch (error) {
      if (error instanceof Error && error.name !== 'AbortError') {
        toast.error('Failed to load users')
      }
    } finally {
      if (!controller.signal.aborted) {
        setLoading(false)
      }
    }
  }, 300)

  return () => {
    clearTimeout(timer)
    controller.abort()
  }
}, [search, teamId])


  async function handleAdd(userId: string) {
    setAdding(userId)

    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/team/${teamId}/members/${userId}`,
        {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
        }
      )

      const data = await res.json()
      if (!res.ok) throw new Error(data.message)

      toast.success('Member added successfully')
      setSearch('')
    } catch (error) {
      toast.error(error instanceof Error ? error.message : 'Something went wrong')
    } finally {
      setAdding(null)
    }
  }

  return (
<Dialog>
  <DialogTrigger
    render={
      <Button variant="outline">
        <Plus className="size-4" />
        Add Member
      </Button>
    }
  />

  <DialogContent className="sm:max-w-[520px/] gap-5">
    <DialogHeader>
      <DialogTitle className="text-base font-medium">
        Add Member
      </DialogTitle>
    </DialogHeader>

    {/* Search */}
    <div className="space-y-2 flex flex-col">
      <label className="text-xs mb-2 text-muted-foreground">
        Email
      </label>

      <Input
        placeholder="Search by name or email..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />
      
    </div>

    {/* Members */}
    <div className="space-y-2">
      <p className="text-xs text-muted-foreground">Members</p>

      <div className="max-h-64 space-y-1 overflow-y-auto">
        {loading ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            Loading users...
          </p>
        ) : users.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No users found.
          </p>
        ) : (
          users.map((user) => (
            <div
              key={user.id}
              className="flex items-center gap-3 rounded-md px-1 py-2 hover:bg-muted/40"
            >
              {/* Avatar */}
              <div className="flex size-9 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-medium text-blue-700">
                {user.name.charAt(0).toUpperCase()}
              </div>

              {/* Name and email */}
              <div className="min-w-0 flex-1 space-y-0.5">
                <p className="truncate text-sm font-medium"
                >
                   <Link href={`/team-and-users/user/${user.id}`}>
                  {user.name}
                      </Link>
                </p>

                <p className="truncate text-[11px] text-muted-foreground">
                  {user.email}
                </p>
              </div>

              {/* Add button */}
              <Button
                size="sm"
                variant="secondary"
                onClick={() => handleAdd(user.id)}
                disabled={adding !== null}
              >
                {adding === user.id ? "Adding..." : "Add"}
              </Button>
            </div>
          ))
        )}
      </div>
    </div>
  </DialogContent>
</Dialog>
  )
}