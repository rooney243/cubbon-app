import {
  FileText,
  Users,
  UserRound,
  ClipboardList,
} from "lucide-react"

const fakeCards = [
  {
    title: "Total Records",
    value: "1,248",
    icon: FileText,
  },
  {
    title: "Total Teams",
    value: "12",
    icon: Users,
  },
  {
    title: "Active Users",
    value: "48",
    icon: UserRound,
  },
  {
    title: "My Records",
    value: "156",
    icon: ClipboardList,
  },
]

export default function DashboardCards({cards}) {
  console.log(cards);
  
  return (
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
      {fakeCards.map(({ title, value, icon: Icon }) => (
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