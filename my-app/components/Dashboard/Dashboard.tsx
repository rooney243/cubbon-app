import React from 'react'
import DashboardHeader from "@/components/Dashboard/DashboardHeader"
import CurrentlyWorkingTable from './CurrentlyWorkingTable/CurrentlyWorkingTable'

const Dashboard = () => {

  return (
        <div className="space-y-6">
          <DashboardHeader  />
          <CurrentlyWorkingTable/>
        </div>
)
}

export default Dashboard