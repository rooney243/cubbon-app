import React from 'react'

import { redirect } from 'next/navigation'
import { getSession } from '@/actions/get-session'
const Home = async () => {
const session=await getSession()
console.log(session);

if (session.user) {
    redirect("/dashboard")
  }

  redirect("/login")
  
  return (
    <div>Home</div>
  )
}

export default Home