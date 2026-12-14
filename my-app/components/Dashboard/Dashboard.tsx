'use client'
import React from 'react'
import { useState } from "react"
import DashboardHeader from "@/components/Dashboard/DashboardHeader"
import TodoTable from "@/components/Dashboard/TodoTable"

const Dashboard = () => {
      const [creating, setCreating] = useState(false)

  return (
        <div className="space-y-6">
          <DashboardHeader onAdd={() => setCreating(true)} />
          <TodoTable creating={creating} onCreatingChange={setCreating} />
        </div>
)
}

export default Dashboard