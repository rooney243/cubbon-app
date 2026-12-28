import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

type RecentRecord = {
  id: string
  table: {
    id: string
    name: string
  }
  createdAt: string
  recordValues: {
    value: string
    column: {
      id: string
      name: string
      description: string
    }
  }[]
  team: {
    id: string
    code: string
    name: string
  } | null
}

interface LastWorkingTableProps {
  recentRecords: RecentRecord[]
}
const LastWorkingTable = ({ recentRecords }:LastWorkingTableProps) => {
  return (
    <div className="overflow-x-auto rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow className="bg-blue-50 hover:bg-blue-50">
            <TableHead className="font-semibold text-slate-700">
              ID
            </TableHead>

            <TableHead className="font-semibold text-slate-700">
              Table
            </TableHead>

            <TableHead className="font-semibold text-slate-700">
              Team
            </TableHead>

            <TableHead className="font-semibold text-slate-700">
              Record Data
            </TableHead>

            <TableHead className="font-semibold text-slate-700">
              Date
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {recentRecords.length > 0 ? (
            recentRecords.map((record) => (
              <TableRow key={record.id} className="hover:bg-muted/30">

                <TableCell className="font-medium">
                  {record.id}
                </TableCell>

                <TableCell>
                  {record.table?.name ?? "—"}
                </TableCell>

                <TableCell>
                  {record.team?.name ?? "—"}
                </TableCell>

                <TableCell>
                  <div className="flex flex-col gap-1">
                    {record.recordValues.map((item) => (
                      <div key={item.column.id}>
                        <span className="font-medium">
                          {item.column.name}:
                        </span>{" "}
                        {item.value}
                      </div>
                    ))}
                  </div>
                </TableCell>

                <TableCell className="whitespace-nowrap text-muted-foreground">
                  {new Date(record.createdAt).toLocaleDateString("en-GB")}
                </TableCell>

              </TableRow>
            ))
          ) : (
            <TableRow>
              <TableCell
                colSpan={5}
                className="h-24 text-center text-muted-foreground"
              >
                No records found.
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  )
}

export default LastWorkingTable