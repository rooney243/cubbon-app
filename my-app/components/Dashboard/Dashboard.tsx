import React from 'react'
import CurrentlyWorkingTable from './CurrentlyWorkingTable/CurrentlyWorkingTable'
import DashboardHeader from './DashboardHeader/DashboardHeader'

const Dashboard = () => {

  return (
        <div className="space-y-6 my-5">
          <DashboardHeader  />
          <CurrentlyWorkingTable/>
        </div>
)
}

export default Dashboard