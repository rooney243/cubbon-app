// "use client"

// import { Columns3, ChevronDown, Plus } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import {
//   Drawer,
//   DrawerClose,
//   DrawerContent,
//   DrawerDescription,
//   DrawerFooter,
//   DrawerHeader,
//   DrawerTitle,
//   DrawerTrigger,
// } from "@/components/ui/drawer"
// import {
//   Popover,
//   PopoverContent,
//   PopoverTrigger,
// } from "@/components/ui/popover"
// import ColumnList from "./ColumnList"
// import { AddColumnDialog } from "./AddColumnDialog"
// type Column = {
//   id: string
//   name: string
//   description: string | null
//   type: string
//   visibility: boolean
//   position?: number
// }
// export default function ManageColumns({
//   columns
// }: {
//   columns: Column[]
// }) {
//   return (
//     <>
//       {/* Mobile: Drawer */}
//       <div className="lg:hidden">
//         <Drawer>
//           <DrawerTrigger
//             render={
//               <Button variant="outline" className="w-full">
//                 <Columns3 />
//                 Columns
//               </Button>
//             }
//           />
//           <DrawerContent>
//             <DrawerHeader className="text-left!">
//               <DrawerTitle>Manage Columns</DrawerTitle>
//               <DrawerDescription>
//                 Show, hide, or reorder table columns.
//               </DrawerDescription>
//             </DrawerHeader>

//             <ColumnList columns={columns} className="my-3 border-y" />

//             <DrawerFooter>
//              <DrawerClose>
//               <AddColumnDialog/>
//             </DrawerClose>
//               <div className="flex gap-2">
//                 <DrawerClose
//                   render={<Button className="flex-1">Apply Changes</Button>}
//                 />
//                 <Button variant="outline" className="flex-1">
//                   Reset
//                 </Button>
//               </div>
//             </DrawerFooter>
//           </DrawerContent>
//         </Drawer>
//       </div>

//       {/* Desktop: Popover */}
//       <div className="hidden lg:block">
//         <Popover>
//           <PopoverTrigger
//             render={
//               <Button variant="outline">
//                 <Columns3 />
//                 Columns
//                 <ChevronDown />
//               </Button>
//             }
//           />
//           <PopoverContent align="end" className="w-72 p-0">
//             <div className="border-b px-4 py-3">
//               <span className="text-sm font-medium">Manage Columns</span>
//             </div>

//             <ColumnList columns={columns} />

//             <div className="border-t p-3">
//               {/* <Button variant="outline" className="w-full">
//                 <Plus />
//                 Add Column
//               </Button> */}
//               <AddColumnDialog  />
//             </div>
//           </PopoverContent>
//         </Popover>
//       </div>
//     </>
//   )
// }



"use client"

import { useState } from "react"
import { Columns3, ChevronDown, Plus, ArrowLeft } from "lucide-react"
import { Button } from "@/components/ui/button"

import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerDescription,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"

import ColumnList from "./ColumnList"
import { AddColumnDialog } from "./AddColumnDialog"

type Column = {
  id: string
  name: string
  description: string | null
  type: string
  visibility: boolean
  position?: number
}

export default function ManageColumns({
  columns,
}: {
  columns: Column[]
}) {
  const [view, setView] = useState<"list" | "add">("list")

  return (
    <>
      {/* Mobile: Drawer */}
      <div className="lg:hidden">
        <Drawer
          onOpenChange={(open) => {
            if (!open) setView("list")
          }}
        >
          <DrawerTrigger
            render={
              <Button variant="outline" className="w-full">
                <Columns3 />
                Columns
              </Button>
            }
          />

          <DrawerContent>
            {view === "list" ? (
              <>
                <DrawerHeader className="text-left!">
                  <DrawerTitle>Manage Columns</DrawerTitle>
                  <DrawerDescription>
                    Show, hide, or reorder table columns.
                  </DrawerDescription>
                </DrawerHeader>

                <ColumnList
                  columns={columns}
                  className="my-3 border-y"
                />

                <DrawerFooter>
                  <Button
                    variant="outline"
                    onClick={() => setView("add")}
                  >
                    <Plus />
                    Add Column
                  </Button>

                  <div className="flex gap-2">
                    <DrawerClose
                      render={
                        <Button className="flex-1">
                          Apply Changes
                        </Button>
                      }
                    />

                    <Button variant="outline" className="flex-1">
                      Reset
                    </Button>
                  </div>
                </DrawerFooter>
              </>
            ) : (
              <>
                <DrawerHeader className="text-left!">
                  <Button
                    variant="ghost"
                    className="w-fit"
                    onClick={() => setView("list")}
                  >
                    <ArrowLeft />
                    Back
                  </Button>

                  <DrawerTitle>Add Column</DrawerTitle>
                  <DrawerDescription>
                    Create a new column for this table.
                  </DrawerDescription>
                </DrawerHeader>

                <AddColumnDialog
                embedded
                  onSuccess={() => setView("list")}
                  onCancel={() => setView("list")}
                />
              </>
            )}
          </DrawerContent>
        </Drawer>
      </div>

      {/* Desktop: Popover */}
      <div className="hidden lg:block">
        <Popover>
          <PopoverTrigger
            render={
              <Button variant="outline">
                <Columns3 />
                Columns
                <ChevronDown />
              </Button>
            }
          />

          <PopoverContent align="end" className="w-72 p-0">
            <div className="border-b px-4 py-3">
              <span className="text-sm font-medium">
                Manage Columns
              </span>
            </div>

            <ColumnList columns={columns} />

            <div className="border-t p-3">
              <AddColumnDialog />
            </div>
          </PopoverContent>
        </Popover>
      </div>
    </>
  )
}