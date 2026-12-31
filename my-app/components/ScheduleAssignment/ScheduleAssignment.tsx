"use client"

import { Suspense } from "react"
import AssignmentActions from "./AssignmentActions"
import GeneralSection from "./GeneralSelection/GeneralSection"

export default function ScheduleAssignment() {
  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 pb-24 pt-6">

      <Suspense fallback={<div className="text-sm text-muted-foreground">Loading...</div>}>
            <GeneralSection />

        <AssignmentActions />
      </Suspense>
    </main>
  )
}