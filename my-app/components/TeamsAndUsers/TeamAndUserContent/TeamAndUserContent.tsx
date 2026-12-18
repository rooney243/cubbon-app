'use client'

import { useSearchParams } from "next/navigation"
import TeamsContent from './TeamsContent/TeamsContent'
import UsersContent from './UsersContent/UsersContent'

const TeamAndUserContent = () => {
  const searchParams = useSearchParams()
  const tab = searchParams.get("tab")

  return tab === "users" ? <UsersContent /> : <TeamsContent />
}

export default TeamAndUserContent