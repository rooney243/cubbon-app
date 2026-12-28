import TableDetails from '@/components/TableDetails/TableDetails'
import React from 'react'

const page = async({params}:{
  params: Promise<{ tableId: string }>
}) => {
  const {tableId}=await params
  
  return (
<TableDetails tableId={tableId}/>
)
}

export default page