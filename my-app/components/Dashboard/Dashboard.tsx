import React from 'react'
import CurrentlyWorkingTable from './CurrentlyWorkingTable/CurrentlyWorkingTable'
import DashboardHeader from './DashboardHeader/DashboardHeader'
import { cookies } from 'next/headers';

const Dashboard = async() => {
  const cookieStore = await cookies();
  const cookieHeader = cookieStore.toString();
  console.log('cookieHeader');
  console.log(cookieHeader);
  console.log('done');
  
  console.log("BEFORE DASHBOARD FETCH");
  
const response = await fetch("https://cubbon-app.onrender.com/api/dashboard", {
  method: "GET",
  headers: {
    Cookie: cookieHeader,
  },
  cache: "no-store",
});

if (!response.ok) {
  console.log("Dashboard API status:", response.status);
  throw new Error("Failed to fetch dashboard");
}

const { data } = await response.json();

console.log("AFTER DASHBOARD FETCH", response.status);

return (
        <div className="space-y-6 my-5">
          <DashboardHeader cards={data?.cards} />
          <CurrentlyWorkingTable recentRecords={data?.recentRecords} />
        </div>
)
}

export default Dashboard