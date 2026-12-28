export type Team = {
  id: string
  name: string
  currentScheduleName?: string | null
}

export type ScheduleAssignmentData = {
  name: string
  teamIds: string[]
}