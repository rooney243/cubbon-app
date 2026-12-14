import {
Table,
TableBody,
TableCell,
TableHead,
TableHeader,
TableRow,
} from "@/components/ui/table"

import { Skeleton } from "@/components/ui/skeleton"

import TodoCreateRow, { CreateTodo } from "./TodoCreateRow"
import TodoDeleteDialog from "./TodoDeleteDialog"

import {
EditableCell,
Todo,
TodoField,
todoFields,
todoLabels,
} from "./TodoTableColumns"

import { authClient } from "@/lib/auth-client"

type Props = {
todos: Todo[]
loading: boolean
creating: boolean
onCancelCreate: () => void
onCreate: (data: CreateTodo) => Promise<void>
onUpdate: (id: string, field: TodoField, value: string) => Promise<void>
onDelete: (id: string) => Promise<void>
}

export default function TodoTableContent({
todos,
loading,
creating,
onCancelCreate,
onCreate,
onUpdate,
onDelete,
}: Props) {
const { data: session } = authClient.useSession()

const isAdmin = session?.user.role === "admin"
const columnCount = todoFields.length + (isAdmin ? 2 : 1)


return (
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
    {creating && (
      <TodoCreateRow
        onCancel={onCancelCreate}
        onSave={onCreate}
      />
    )}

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
    ) :todos?.length === 0 && !creating ? (
      <TableRow>
        <TableCell
          colSpan={columnCount}
          className="h-24 text-center text-muted-foreground"
        >
          No todos found.
        </TableCell>
      </TableRow>
    ) : (
      todos?.map((todo) => (
        <TableRow key={todo.id}>
          {todoFields.map((field) => (
            <TableCell key={field}>
              <EditableCell
value={field === "team" ? todo.team?.name : todo[field]}           
     field={field}
                onSave={(value) => onUpdate(todo.id, field, value)}
              />
            </TableCell>
          ))}

          {/* {isAdmin && (
            <TableCell>
              {todo?.team?.name }
            </TableCell>
          )} */}

          <TableCell>
            <TodoDeleteDialog
              onDelete={() => onDelete(todo.id)}
            />
          </TableCell>
        </TableRow>
      ))
    )}
  </TableBody>
</Table>

)
}