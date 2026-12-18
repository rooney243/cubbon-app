import { Button } from '../../ui/button'
import { Download, Upload } from 'lucide-react'
import CreateRecordDialog from '../../Dashboard/CreateRecordDialog'

const TableDetailHeader = () => {
  return (
    <div className="flex flex-col gap-4 pt-5 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-xl font-bold">Records</h2>
        <p className="text-sm text-muted-foreground">
          Manage and organize your records.
        </p>
      </div>

      <div className="flex items-center gap-2">
        <Button variant="secondary" className="flex-1 sm:flex-none">
          <Download className="size-4" />
          Export
        </Button>

        <Button variant="secondary" className="flex-1 sm:flex-none">
          <Upload className="size-4" />
          Import
        </Button>

        <div className="flex-1 sm:flex-none">
          <CreateRecordDialog />
        </div>
      </div>
    </div>
  )
}

export default TableDetailHeader