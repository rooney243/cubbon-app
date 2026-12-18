import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import { Trash2 } from "lucide-react"

const records = [
  {
    id: 1,
    zone: "Zone 1",
    feeder: "Feeder A",
    startPoint: "Point A",
    trid: "TR-102",
    comment: "Maintenance required",
  },
  {
    id: 2,
    zone: "Zone 2",
    feeder: "Feeder B",
    startPoint: "Point B",
    trid: "TR-205",
    comment: "Inspection completed",
  },
]

const CubbonTable = () => {
  return (
    <>
      {/* Desktop */}
      <div className="hidden w-full overflow-hidden rounded-lg border sm:block">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Zone</TableHead>
              <TableHead>Feeder</TableHead>
              <TableHead>Start Point</TableHead>
              <TableHead>TR-ID</TableHead>
              <TableHead>Comment</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {records.map((record) => (
              <TableRow key={record.id}>
                <TableCell>{record.zone}</TableCell>
                <TableCell>{record.feeder}</TableCell>
                <TableCell>{record.startPoint}</TableCell>
                <TableCell>{record.trid}</TableCell>
                <TableCell>{record.comment}</TableCell>
                <TableCell className="text-right">
                  <Button variant="ghost" size="icon">
                    <Trash2 className="size-4 text-destructive" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>

      {/* Mobile */}
      <div className="space-y-3 sm:hidden">
  {records.map((record) => (
    <div key={record.id} className="rounded-lg border p-3.5">
      <div className="flex flex-wrap gap-x-3 gap-y-1 text-xs text-muted-foreground">
        <span>Zone: {record.zone}</span>
        <span>Feeder: {record.feeder}</span>
        <span>TR-ID: {record.trid}</span>
      </div>

      <div className="mt-3 text-sm">
        <span className="text-muted-foreground">Start Point: </span>
        {record.startPoint}
      </div>

      <div className="mt-2 text-sm">
        <span className="text-muted-foreground">Comment: </span>
        {record.comment}
      </div>

      <div className="mt-4 flex items-center gap-2 border-t pt-3">
        <Button variant="outline" size="sm" className="flex-1">
          View Details
        </Button>

        <Button variant="ghost" size="icon">
          <Trash2 className="size-4 text-destructive" />
        </Button>
      </div>
    </div>
  ))}
</div>
    </>
  )
}

export default CubbonTable