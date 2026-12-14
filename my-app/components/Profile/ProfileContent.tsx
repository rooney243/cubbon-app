import { Suspense } from "react"
import PersonalInfo from "./PersonalInfo"
import TeamInfo from "./TeamInfo"

export default function ProfileContent() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
    <div className="space-y-6 p-3">
        
      <PersonalInfo />
      <TeamInfo />
    </div>
    </Suspense>
  )
}