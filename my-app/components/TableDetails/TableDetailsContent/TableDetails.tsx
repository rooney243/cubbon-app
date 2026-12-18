import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { Skeleton } from "@/components/ui/skeleton"

import {
  EditableCell,
  Todo,
  TodoField,
  todoFields,
  todoLabels,
} from "./EditTableCell"

import { authClient } from "@/lib/auth-client"
import AlertDeleteDialog from "./AlertDeleteDialog"
import { Button } from "@/components/ui/button"

type Props = {
  todos: Todo[]
  loading: boolean
  onUpdate: (id: string, field: TodoField, value: string) => Promise<void>
  onDelete: (id: string) => Promise<void>
}

export default function TableDetails({
  todos,
  loading,
  onUpdate,
  onDelete,
}: Props) {
  const { data: session } = authClient.useSession()
  const isAdmin = session?.user.role === "admin"
  const columnCount = todoFields.length + 1

  return (
    <>
      {/* Desktop */}
      <div className="hidden sm:block">
        <Table>
          <TableHeader>
            <TableRow>
              {todoFields.map((field) => (
                <TableHead key={field}>
                  {todoLabels[field]}
                </TableHead>
              ))}

              <TableHead className="w-12">
                <span className="sr-only">Actions</span>
              </TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {loading ? (
              Array.from({ length: 5 }).map((_, index) => (
                <TableRow key={index}>
                  {Array.from({ length: columnCount }).map((_, cellIndex) => (
                    <TableCell key={cellIndex}>
                      <Skeleton className="h-5 w-24" />
                    </TableCell>
                  ))}
                </TableRow>
              ))
            ) : todos?.length === 0 ? (
              <TableRow>
                <TableCell
                  colSpan={columnCount}
                  className="h-24 text-center text-muted-foreground"
                >
                  No todos found.
                </TableCell>
              </TableRow>
            ) : (
              todos.map((todo) => (
                <TableRow key={todo.id}>
                  {todoFields.map((field) => (
                    <TableCell key={field}>
                      <EditableCell
                        value={
                          field === "team"
                            ? todo.team?.name
                            : todo[field]
                        }
                        field={field}
                        onSave={(value) =>
                          onUpdate(todo.id, field, value)
                        }
                      />
                    </TableCell>
                  ))}

                  <TableCell>
                    <AlertDeleteDialog
                      onDelete={() => onDelete(todo.id)}
                    />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </div>

{/* Mobile */}
<div className="space-y-1.5 sm:hidden">
  {todos.map((todo) => (
    <div key={todo.id} className="rounded-md border p-2.5">
      <div className="flex flex-wrap gap-x-2 gap-y-0.5 text-[11px] text-muted-foreground">
        <span>Zone: {todo.zone}</span>
        <span>Feeder: {todo.feeder}</span>
        <span>TR-ID: {todo.trid}</span>
      </div>

      <div className=" text-sm">
        <EditableCell
          value={todo.startPoint}
          field="startPoint"
          onSave={(value) => onUpdate(todo.id, "startPoint", value)}
        />
      </div>

      <div className="text-sm text-muted-foreground">
        <EditableCell
          value={todo.describe}
          field="describe"
          onSave={(value) => onUpdate(todo.id, "describe", value)}
        />
      </div>

      <div className=" flex items-center  border-t pt-2">
        <Button variant="outline" size="sm" className=" flex-1 ">
          View Details
        </Button>

        <AlertDeleteDialog onDelete={() => onDelete(todo.id)} />
      </div>
    </div>
  ))}
</div>    </>
  )
}