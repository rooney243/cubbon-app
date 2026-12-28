import TableDetailHeader from './TableDetailHeader/TableDetailHeader'
import TableDetailsContent from './TableDetailsContent/TableDetailsContent'

const TableDetails = ({tableId}:{tableId:string}) => {



  return (
    
    <>
    <TableDetailHeader tableId={tableId}/>
    <TableDetailsContent tableId={tableId} />
    </>
  )
}

export default TableDetails