import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Badge } from "@/components/ui/badge"

const records = [
  {
    id: 1,
    name: "Ahmed Ali",
    department: "IT",
    status: "Active",
    date: "May 20, 2026",
  },
  {
    id: 2,
    name: "Sara Mohammed",
    department: "HR",
    status: "Active",
    date: "May 19, 2026",
  },
  {
    id: 3,
    name: "Omar Khaled",
    department: "Finance",
    status: "Active",
    date: "May 18, 2026",
  },
]

const LastWorkingTable = ({recentRecords}) => {
  console.log(recentRecords);
  
  return (
    <div className="overflow-hidden rounded-lg border">
      <Table>
        <TableHeader>
          <TableRow className="bg-blue-50 hover:bg-blue-50">
            <TableHead className="font-semibold text-slate-700">ID</TableHead>
            <TableHead className="font-semibold text-slate-700">Name</TableHead>
            <TableHead className="font-semibold text-slate-700">
              Department
            </TableHead>
            <TableHead className="font-semibold text-slate-700">
              Status
            </TableHead>
            <TableHead className="font-semibold text-slate-700">
              Date
            </TableHead>
          </TableRow>
        </TableHeader>

        <TableBody>
          {records.map((record) => (
            <TableRow key={record.id} className="hover:bg-muted/30">
              <TableCell className="font-medium">{record.id}</TableCell>

              <TableCell className="font-medium">
                {record.name}
              </TableCell>

              <TableCell>{record.department}</TableCell>

              <TableCell>
                <Badge
                  variant="outline"
                  className="border-green-200 bg-green-50 text-green-700"
                >
                  {record.status}
                </Badge>
              </TableCell>

              <TableCell className="whitespace-nowrap text-muted-foreground">
                {record.date}
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  )
}

export default LastWorkingTable