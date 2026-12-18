import React from 'react'
import TeamHeader from './TeamHeader/TeamHeader'
import TeamTable from './TeamContent/TeamTable'

const Team = () => {
  return (
<div className=' space-y-6 my-4'>
    <TeamHeader/>
    <TeamTable/>
</div>
  )
}

export default Team