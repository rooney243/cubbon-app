import {
  FileText,
  Users,
  UserRound,
  ClipboardList,
} from "lucide-react"

interface DashboardCardsProps {
  cards:{
    tablesCount:number
    recordsCount:number
    usersActiveCount:number
    teamsCount:number
  }
}

export default function DashboardCards({cards}:DashboardCardsProps) {
const fakeCards = [
  {
    title: "Total Tables",
    value: cards.tablesCount,
    icon: FileText,
  },
  {
    title: "Total Records",
    value: cards.recordsCount,
    icon:  ClipboardList,
  },
  {
    title: "Active Users",
    value: cards.usersActiveCount,
    icon: UserRound,
  },
  {
    title: "Total Teams",
    value: cards.teamsCount,
    icon: Users,
  },
]

  
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      {fakeCards.map(({ title, value,icon: Icon }) => (
        <div
          key={title}
          className="rounded-xl border bg-card p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5"
        >
          <div className="mb-3 flex size-10 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
            <Icon className="size-6" />
          </div>

          <p className="text-2xl font-bold tracking-tight text-foreground sm:text-3xl">
            {value}
          </p>

          <p className="mt-1 text-sm font-medium text-muted-foreground">
            {title}
          </p>
        </div>
      ))}
    </div>
  )
}