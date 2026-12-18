import { Button } from '@/components/ui/button'
import { Plus, Table2 } from 'lucide-react'
import React from 'react'

const MyTablesHeader = () => {
  return (
<div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="flex items-start gap-3">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">
          <Table2 className="size-6" />
        </div>

        <div>
          <h1 className="text-2xl font-bold tracking-tight">
            My Tables
          </h1>
          <p className="text-sm text-muted-foreground">
            Manage your tables and work with your data
          </p>
        </div>
      </div>

      <Button variant={'outline'}>
        <Plus className="size-4" />
        Create New Table
      </Button>
    </div>
      )
}

export default MyTablesHeader