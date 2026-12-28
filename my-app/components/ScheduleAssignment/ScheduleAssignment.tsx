"use client"

import GeneralSection from "./GeneralSection"
import HoursSection from "./HoursSection"
import AssignmentFooter from "./AssignmentFooter"

export default function ScheduleAssignment() {
  return (
    <main className="mx-auto max-w-5xl space-y-8 px-4 pb-24 pt-6">
      <GeneralSection />
      <HoursSection />
      <AssignmentFooter />
    </main>
  )
}