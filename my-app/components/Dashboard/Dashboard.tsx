import React from 'react'
import DashboardHeader from "@/components/Dashboard/DashboardHeader"
import TodoTable from "@/components/Dashboard/TodoTable"

const Dashboard = () => {

  return (
        <div className="space-y-6">
          <DashboardHeader  />
          <TodoTable/>
        </div>
)
}

export default Dashboard