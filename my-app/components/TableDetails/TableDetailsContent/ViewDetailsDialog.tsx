"use client"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogTrigger,
} from "@/components/ui/dialog"

const ViewDetailsDialog = ({ record, columns }) => {
  return (
    <Dialog>
      <DialogTrigger render={
        <Button variant="outline" size="sm" className="flex-1">
          View Details
        </Button>
      } />

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Record Details</DialogTitle>
          <DialogDescription>
            View record information and values.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground">Team</p>
            <p className="font-medium">
              {record?.team?.name || "by admin"}
            </p>
          </div>



<div className="space-y-3">
  <p className="text-sm text-muted-foreground">Record Values</p>

  <div className="overflow-x-auto rounded-md border">
    <Table>
      <TableHeader>
        <TableRow className="bg-muted hover:bg-muted">
          {columns.map((column) => (
            <TableHead key={column.id} className="whitespace-nowrap">
              {column.name}
            </TableHead>
          ))}
        </TableRow>
      </TableHeader>

      <TableBody>
        <TableRow>
          {columns.map((column) => {
            const value = record.recordValues.find(
              (item) => item.columnId === column.id
            )?.value

            return (
              <TableCell key={column.id} className="align-top">
                {value || "—"}
              </TableCell>
            )
          })}
        </TableRow>
      </TableBody>
    </Table>
  </div>
</div>



        </div>
      </DialogContent>
    </Dialog>
  )
}

export default ViewDetailsDialog