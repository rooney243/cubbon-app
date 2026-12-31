"use client"

import { useEffect, useState } from "react"
import { toast } from "sonner"


type Column = {
  id: string
  name: string
  description: string | null
  type: string
  visibility: boolean
  position?: number
}

type RecordValue = {
  id: string
  value: string
  columnId: string
  recordId: string
}

type TableRecord = {
  id: string
  teamId: string
  team?: {
    id: string
    name: string
    code: string
  }
  recordValues: RecordValue[]
}

type TableData = {
  id: string
  name: string
  columns: Column[]
  records: TableRecord[]
}

import TableToolbar from "./TableToolbar/TableToolbar"
import TablePagination from "./TablePagination"
import TableDetails from "./TableDetails/TableDetails"

export default function TableDetailsContent({tableId}:{tableId:string}) {
  const [tableData, setTableData] = useState<TableData | null>(null)
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")
  const [totalPages, setTotalPages] = useState(1)
  // Fetch todos
  useEffect(() => {
    const controller = new AbortController()

    async function loadTodos() {
      setLoading(true)

      try {
        // const data = await getTodos(page, sortOrder)
        const res=await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/table/${tableId}`, {
          credentials: 'include',
          signal: controller.signal,
        })


        const data=await res.json()
        console.log(data);
        
        setTableData(data)
        console.log(tableData);
        
        // setTotalPages(data?.data?.todos?.pagination?.totalPages)
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Failed to load todos"
        )
      } finally {
        setLoading(false)
      }
    }

    loadTodos()
  }, [page, sortOrder])



  return (
    <div className="space-y-6">
      <TableToolbar

        columns={tableData?.columns ?? []}
        search={search}
        onSearch={(value) => {
          setSearch(value)
          setPage(1)
        }}
        sortOrder={sortOrder}
        onSort={() =>
          setSortOrder((current) =>
            current === "asc" ? "desc" : "asc"
          )
        }
      />

      <TableDetails 
      
      table={tableData}
      loading={loading}
      />

      <TablePagination
        page={page}
        totalPages={totalPages}
        onPage={setPage}
      />
    </div>
  )
}