
import MembersSelector from "./MembersSelector"
import TableSelector from "./TableSelector"
    import { Suspense } from "react"

export default function GeneralSection() {

  return (
    <section className="space-y-4">
      {/* Header */}
      <div>
        <h2 className="text-base font-semibold">General</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          Basic information and team assignment.
        </p>
      </div>

      <div className="overflow-hidden rounded-xl border">
        {/* Schedule Name */}
    
<Suspense fallback={<div>Loading...</div>}>
<TableSelector schedules={ [
  {
    id: "sch_001",
    name: "Morning Shift",
  },
  {
    id: "sch_002",
    name: "Evening Shift",
  },
  {
    id: "sch_003",
    name: "Night Shift",
  },
  {
    id: "sch_004",
    name: "Full Time",
  },
  {
    id: "sch_005",
    name: "Weekend Shift",
  },
  {
    id: "sch_006",
    name: "Customer Support",
  },
  {
    id: "sch_007",
    name: "Technical Team",
  },
  {
    id: "sch_008",
    name: "Flexible Hours",
  },
  {
    id: "sch_009",
    name: "Part Time",
  },
  {
    id: "sch_010",
    name: "Administrative Shift",
  },
]}/>
</Suspense>
        
        {/* Team Assignment */}
        <div className="border-t p-4">
          <MembersSelector />
        </div>
      </div>
    </section>
  )
}