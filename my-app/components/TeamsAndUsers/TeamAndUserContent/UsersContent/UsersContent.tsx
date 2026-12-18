'use client'

import { useState } from 'react'
import UsersToolbar from './UsersToolbar'
import UsersTable from './UsersTable'
import UsersPagination from './UsersPagination'

const UsersContent = () => {
//   const [users, setUsers] = useState([])
//   const [loading, setLoading] = useState(false)
  const [search, setSearch] = useState('')
  const [page, setPage] = useState(1)
  const [totalPages, setTotalPages] = useState(1)

  return (
    <div className="space-y-4">
      <UsersToolbar
        search={search}
        onSearch={setSearch}
      />

      <UsersTable      />

      <UsersPagination
        page={page}
        totalPages={totalPages}
        onPage={setPage}
      />
    </div>
  )
}

export default UsersContent