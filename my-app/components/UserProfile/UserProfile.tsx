import { cookies } from "next/headers"

import UserInfo from "./UserInfo"
import UserProfileHeader from "./UserProfileHeader"
import UserTeam from "./UserTeam"

const UserProfile = async ({ id }: { id: string }) => {

const cookieStore = await cookies()


const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/user/${id}`, {
  headers: {
    Cookie: cookieStore.toString(),
    },
  cache: "no-store",
})


const data = await res.json()

const user = data?.user

return (
    <div className="my-4 space-y-6">
      <UserProfileHeader user={user} />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className={
          user?.role !== "admin" ? 
          "lg:col-span-2" : "lg:col-span-3"}>
            <UserInfo user={user} />
        </div>

        {user?.role!='admin'&&<UserTeam team={user?.team} />}
      </div>
    </div>
  )
}

export default UserProfile