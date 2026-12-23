import React from 'react'
import DashboardWelcome from './DashboardWelcome'
import DashboardCards from './DashboardCards'

const DashboardHeader = ({cards}) => {
  return (
    <>
        <DashboardWelcome/>
        <DashboardCards cards={cards}/> 
    </>
  )
}

export default DashboardHeader