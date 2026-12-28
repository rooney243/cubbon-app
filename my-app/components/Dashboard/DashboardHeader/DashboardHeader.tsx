import React from 'react'
import DashboardWelcome from './DashboardWelcome'
import DashboardCards from './DashboardCards'

interface dashboardHeaderProps{
   cards:{
    tablesCount:number
    recordsCount:number
    usersActiveCount:number
    teamsCount:number
  }
}
const DashboardHeader = ({cards}:dashboardHeaderProps) => {
  return (
    <>
        <DashboardWelcome/>
        <DashboardCards cards={cards}/> 
    </>
  )
}

export default DashboardHeader