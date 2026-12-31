'use client'

import { useEffect, useState } from 'react'
import { toast } from 'sonner'
import { useRouter, useSearchParams } from 'next/navigation'

import UsersToolbar from './UsersToolbar/UsersToolbar'
import UsersTable from './UsersTable/UsersTable'
import UsersPagination from './UsersPagination'

interface PaginationProps {
  limit: number
  totalUsers: number
  totalPages: number
  hasNextPage: boolean
  hasPrevPage: boolean
}

interface TeamProps {
  id: string
  name: string
  code: string
}

interface UserProps {
  id: string
  email: string
  emailVerified: boolean
  banned: boolean
  banReason: string | null
  banExpires: Date | null
  name: string
  image: string | null
  role: string
  teamId: string | null
  team: TeamProps | null
}

const UsersContent = () => {
  const [users, setUsers] = useState<UserProps[]>([])
  const [teams, setTeams] = useState<TeamProps[]>([])
  const [loading, setLoading] = useState(true)

  const router = useRouter()
  const searchParams = useSearchParams()

  const page = Math.max(1, Number(searchParams.get('page')) || 1)
  const search = searchParams.get('name') ?? ''
const team=searchParams.get('team') ?? ''
  const [pagination, setPagination] = useState<PaginationProps>({
    limit: 10,
    totalUsers: 0,
    totalPages: 0,
    hasNextPage: false,
    hasPrevPage: false,
  })

  useEffect(() => {
    const controller = new AbortController()

    const timeout = setTimeout(async () => {
      setLoading(true)

      try {
        const params = new URLSearchParams({
          team:String(team),
          page: String(page),
          limit: String(pagination.limit),
          name: search.trim(),
        })

        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/api/user?${params}`,
          {
            credentials: 'include',
            // signal: controller.signal,
          }
        )

        const result = await res.json()

        if (!res.ok) {
          throw new Error(result.message || 'Failed to load users')
        }

        setUsers(result.data.users)
        setTeams(result.data.teams)

        setPagination(prev => ({
          ...prev,
          totalUsers: result.data.pagination.totalUsers,
          totalPages: result.data.pagination.totalPages,
          hasNextPage: result.data.pagination.hasNextPage,
          hasPrevPage: result.data.pagination.hasPrevPage,
        }))

      } catch (error) {
        if (error instanceof Error && error.name === 'AbortError') {
          return
        }

        toast.error(
          error instanceof Error
            ? error.message
            : 'Failed to load users'
        )
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false)
        }
      }
    }, 400)

    return () => {
      clearTimeout(timeout)
      controller.abort()
    }
  }, [page, pagination.limit,team, search])



  const handlePageChange = (newPage: number) => {
    const params = new URLSearchParams(searchParams.toString())

    params.set('page', String(newPage))

    router.replace(`?${params.toString()}`)
  }

  return (
    <div className="space-y-4">
      <UsersToolbar
        teams={teams}
      />

      <UsersTable
        loading={loading}
        users={users}
      />

      <UsersPagination
        page={page}
        totalPages={pagination.totalPages}
        onPage={handlePageChange}
      />
    </div>
  )
}

export default UsersContent