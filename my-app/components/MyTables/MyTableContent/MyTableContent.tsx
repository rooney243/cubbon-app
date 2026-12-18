import MyTableCard from "./MyTableCard"

const tables = [
  {
    id:'1',
    title: "Records 2026",
    records: 120,
    department: "IT, Finance",
    lastUpdated: "Today, 10:45 AM",
    status: "Active" as const,
  },
  {
    id:'2',
    title: "Maintenance 2025",
    records: 340,
    department: "Operations",
    lastUpdated: "Dec 10, 2025",
    status: "Completed" as const,
  },
  {
    id:'3',
    title: "Field Data",
    records: 85,
    department: "Field Team",
    lastUpdated: "Nov 28, 2025",
    status: "Archived" as const,
  },
  {
    id:'4',
    title: "Employees",
    records: 250,
    department: "HR",
    lastUpdated: "Nov 15, 2025",
    status: "Active" as const,
  },
]

const MyTableContent = () => {
  return (
    <div className="grid gap-4 md:grid-cols-2">
      {tables.map((table) => (
        <MyTableCard key={table.title} {...table} />
      ))}
    </div>
  )
}

export default MyTableContent