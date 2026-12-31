'use client'
import { Suspense, useEffect, useState } from "react";
import { Skeleton } from "@/components/ui/skeleton";
import MembersSelector from "./MembersSelector";
import TableSelector from "./TableSelector";
import React from 'react'

const GeneralSection = () => {


  interface teamsAndUsersType{
    teams:{
      id:string,
      name:string,
      code:string,
    }[],
    tables:{
      name:string,
      createdAt:Date,
      id:string
    }[]
  }
const [teamsAndUsers,setTeamsAndUsers]=useState<teamsAndUsersType>()

  useEffect(()=>{
const fetchData=async()=>{
  const res=await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/table/assignment-data`)

const data=await res.json()


setTeamsAndUsers(data?.data)
}

fetchData()
  },[])
console.log(teamsAndUsers);




  return (
    <section className="space-y-4">
      <div>
        <h2 className="text-base font-semibold tracking-tight">General</h2>
        <p className="text-sm text-muted-foreground">
          Basic information and team assignment.
        </p>
      </div>

      <div className="divide-y overflow-hidden rounded-xl border bg-card">
        <div className="p-4">
          <Suspense fallback={<Skeleton className="h-9 w-full" />}>
            <TableSelector schedules={teamsAndUsers?.tables ??[]} />
          </Suspense>
        </div>

        <div className="p-4">
          <MembersSelector teams={teamsAndUsers?.teams ??[]} />
        </div>
      </div>
    </section>
  );}

export default GeneralSection



