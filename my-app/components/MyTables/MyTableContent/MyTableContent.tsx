import { cookies } from "next/headers"
import MyTableCard from "./MyTableCard"



interface TableItem {
  id: string
  name: string
  description: string
  isActive: boolean
  createdAt: string
  updatedAt: string
  _count?: {
    records: number
  }
}

const MyTableContent = async() => {
const cookieStore = await cookies()

  const response = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/table`,
    {
      headers: {
        Cookie: cookieStore.toString(),
      },
      cache: "no-store",
    }
  )

  if (!response.ok) {
    throw new Error("Failed to fetch tables")
  }

  const result = await response.json()

  const tables: TableItem[] = result

console.log(tables);

  return (
    <div className="grid gap-4 md:grid-cols-2">
      {tables.map((table) => (
        <MyTableCard 
        key={table.id}
          id={table.id}
          name={table.name}
          records={table._count?.records ?? 0}
          description={table.description}
          lastUpdated={new Date(table.updatedAt).toLocaleDateString("en-GB")}
          status={table.isActive ? "Active" : "Archived"}

        />
      ))}
    </div>
  )
}

export default MyTableContent