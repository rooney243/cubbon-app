import React from 'react'
import TeamHeader from './TeamHeader/TeamHeader'
import TeamTable from './TeamContent/TeamTable'
import { cookies } from 'next/headers';

const Team = async({teamId}:{teamId:string}) => {
  console.log(teamId);
  const cookieStore=await cookies()
 const  res=await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/team/${teamId}`, {
  headers: {
    Cookie: cookieStore.toString(),
    },
  cache: "no-store",
})
const data=await res.json()

console.log(data);


  return (
<div className=' space-y-6 my-4'>
    <TeamHeader name={data?.team.name} count={data?.team?._count} teamId={teamId}/>
    <TeamTable members={data?.team?.users}/>
</div>
  )
}

export default Team