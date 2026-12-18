'use client'

import { useState } from 'react'
import { Plus } from 'lucide-react'
import { Button } from '@/components/ui/button'

import MyTableHeader from './MyTableHeader'
import CubbonTable from './CubbonTable'
import MyTablePagination from './MyTablePagination'
import MyTableToolbar from './MyTableToolbar/MyTableToolbar'
import CubbonDialog from './CubbonDialog'

const MyTable = () => {
  const [page, setPage] = useState(1)

  return (
<div className="my-4 space-y-4 pb-20 sm:pb-4">
    
    <div className='flex justify-between'>
              <MyTableHeader />
            
         {/* Desktop */}
<CubbonDialog/>
    </div>
        
      <MyTableToolbar />
      <CubbonTable />

      <MyTablePagination
        page={page}
        totalPages={5}
        onPageChange={setPage}
      />

 
    </div>
  )
}

export default MyTable