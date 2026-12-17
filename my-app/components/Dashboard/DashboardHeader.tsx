import React from 'react'
import { Download, Plus, Upload } from "lucide-react"
import { Button } from "@/components/ui/button"
import CreateRecordDialog from './CreateRecordDialog'

const DashboardHeader = () => {
  return (
<div className="flex items-center justify-between gap-4  pt-5">
  <div>
    <h2 className='size-6 font-bold'>Records</h2>
    <p className="text-sm text-muted-foreground">
      Manage and organize your records.
    </p>
  </div>

  <div className="flex items-center gap-2">
    <Button variant={'secondary'}>
      <Download className="size-4" />
      Export
    </Button>

    <Button variant={'secondary'}>
      <Upload className="size-4" />
      Import
    </Button>

    <Button onClick={()=>{console.log('hello world!');
    }} variant={'outline'}>
      <Plus className="size-4" />
      Add Record
    </Button>
    <CreateRecordDialog/>

  </div>
</div>

)
}

export default DashboardHeader