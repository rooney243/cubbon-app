import { getSession } from "@/actions/get-session"

const DashboardHeader = async() => {
    const {data}=await getSession()
console.log(data);

    return (
  <div className="space-y-1">
      <h1 className="text-2xl font-semibold tracking-tight">
        Welcome back, {data.user.name || "there"} 👋
      </h1>

      <p className="text-sm text-muted-foreground">
        Here&apos;s an overview of your workspace and recent records.
      </p>
    </div>
)
}

export default DashboardHeader