import React from 'react'
import CurrentlyWorkingTable from './CurrentlyWorkingTable/CurrentlyWorkingTable'
import DashboardHeader from './DashboardHeader/DashboardHeader'
import { cookies } from 'next/headers';

const Dashboard = async() => {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore.toString();
  console.log("API URL:", process.env.NEXT_PUBLIC_API_URL)
const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/dashboard`, {
  method: "GET",
  headers: {
    Cookie: cookieHeader,
  },
  cache: "no-store",
});

if (!response.ok) {
  throw new Error("Failed to fetch dashboard");
}

const { data } = await response.json();


return (
        <div className="space-y-6 my-5">
          <DashboardHeader cards={data?.cards} />
          <CurrentlyWorkingTable recentRecords={data?.recentRecords} />
        </div>
)
}

export default Dashboard