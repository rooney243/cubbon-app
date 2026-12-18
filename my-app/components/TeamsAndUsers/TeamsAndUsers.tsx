import React, { Suspense } from 'react'
import TeamAndUsersHeader from './TeamAndUsersHeader/TeamAndUsersHeader'
import TeamsAndUsersTabs from './TeamAndUsersTabs/TeamAndUsersTabs'
import TeamAndUserContent from './TeamAndUserContent/TeamAndUserContent'

const TeamsAndUsers = () => {
  return (
    <div className='space-y-6 my-4'>
        <TeamAndUsersHeader/>
        <Suspense fallback={null}>
            <TeamsAndUsersTabs/>
            <TeamAndUserContent/>
        </Suspense>
    </div>
  )
}

export default TeamsAndUsers