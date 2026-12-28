import CreateRecordDialog from '../../Dashboard/CreateRecordDialog'

const TableDetailHeader = ({tableId}:{tableId:string}) => {
  return (
    <div className="flex  gap-4 pt-5 flex-row sm:items-center sm:justify-between">
      <div>
        <h2 className="text-xl font-bold">Manage Records</h2>
        <p className="text-sm text-muted-foreground">
          Manage and organize your records.
        </p>
      </div>

       <div className="flex-1 sm:flex-none">
          <CreateRecordDialog tableId={tableId} />
        </div>
    </div>
  )
}

export default TableDetailHeader