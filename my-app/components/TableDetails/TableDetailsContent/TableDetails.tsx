"use client"

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import { toast } from "sonner"
import { authClient } from "@/lib/auth-client"

import { EditableCell } from "./EditTableCell"
import AlertDeleteDialog from "./AlertDeleteDialog"
import ViewDetailsDialog from "./ViewDetailsDialog"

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

type Record = {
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
  records: Record[]
}

type Props = {
  table: TableData | null
  loading: boolean
}

export default function TableDetails({ table, loading }: Props) {
  const { data: session } = authClient.useSession()
  const isAdmin = session?.user.role === "admin"

  // const [records, setRecords] = useState<Record[]>(table?.records )

  const columns = table?.columns ?? []
  const columnCount = columns.length + (isAdmin ? 2 : 1)

  
  const deleteRecord = async (recordId: string) => {
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/record/${recordId}/table/${table?.id}`,
        {
          method: "DELETE",
          credentials: "include",
        }
      )

      if (!res.ok) throw new Error()


      toast.success("Record deleted")
    } catch {
      toast.error("Failed to delete record")
      throw new Error("Delete failed")
    }
  }

const getValue = (record: Record, columnId: string) => {
  console.log('record');
  console.log(record);
  
  const valuesMap = new Map(
    record.recordValues.map((item) => [
      item.columnId,
      item.value,
    ])
  )

  return valuesMap.get(columnId) ?? ""
}

  if (!loading && columns.length === 0) {
  return (
    <div className="py-10 text-center text-sm text-muted-foreground">
      This table has no columns yet.
    </div>
  )
}
  return (
    <>
      {/* Desktop */}
      <div className="hidden sm:block">
        <Table>
          <TableHeader>
            <TableRow>
              {columns.map((column) => (
                <TableHead key={column.id}>
                  {column.name}
                </TableHead>
              ))}

              {isAdmin && (
                <TableHead className="w-12">
                  Actions
                </TableHead>
              )}
            </TableRow>
          </TableHeader>

          <TableBody>
            {loading ? (
              Array.from({ length: 5 }).map((_, index) => (
                <TableRow key={index}>
                  {Array.from({ length: columnCount }).map((_, i) => (
                    <TableCell key={i}>
                      <Skeleton className="h-5 w-24" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : table?.records.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={columnCount}
                  className="h-24 text-center text-muted-foreground"
                >
                  No records found.
                </TableCell>
              </TableRow>
            ) : (
              table?.records.map((record) => (
                <TableRow key={record.id}>
                  {columns.map((column) => (
                    <TableCell key={column.id}>
                      <EditableCell
  value={getValue(record, column.id)}
  columnName={column.name}
  recordId={record.id}
  columnId={column.id}
/>
                    </TableCell>
                  ))}

                  {isAdmin && (
                    <TableCell>
                      <AlertDeleteDialog
                        onDelete={() => deleteRecord(record.id)}
                      />
                    </TableCell>
                  )}
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

      {/* Mobile */}
      <div className="space-y-1.5 sm:hidden">
        {loading ? (
          Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="rounded-md border p-3 space-y-3">
              <Skeleton className="h-5 w-32" />
              <Skeleton className="h-5 w-full" />
              <Skeleton className="h-5 w-3/4" />
            </div>
          ))
        ) : table?.records.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted-foreground">
            No records found.
          </p>
        ) : (
          table?.records.map((record) => (
            <div key={record.id} className="rounded-md border p-2.5">
              <div className="space-y-2">
                {columns.map((column) => (
                  <div key={column.id} className="text-sm">
                    <div className="text-xs text-muted-foreground">
                      {column.name}
                    </div>

                   <EditableCell
  value={getValue(record, column.id)}
  columnName={column.name}
  recordId={record.id}
  columnId={column.id}
/>
                  </div>
                ))}
              </div>

              {isAdmin && (
                <div className="flex items-center border-t pt-2 mt-2">
                  <ViewDetailsDialog record={record} columns={columns} />
                  <AlertDeleteDialog
                    onDelete={() => deleteRecord(record.id)}
                  />
                </div>
              )}
            </div>
          ))
        )}
      </div>
    </>
  )
}

