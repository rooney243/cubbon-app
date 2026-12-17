"use client"

import { useEffect, useState } from "react"
import { toast } from "sonner"


 type Todo = {
  id: string
  zone: string
  feeder: string
  startPoint:string
  smid: string
  enclouser:string
  trid: string
  describe: string
  team?:{
    name: string
    id: string
    code:string
  }
}

 type TodoField = Exclude<keyof Todo, "id">

import {
  getTodos,
  updateTodo,
  deleteTodo,
} from "./services/TableServices"
import TableToolbar from "./TableToolbar"
import TablePagination from "./TablePagination"
import TableDetails from "./TableDetails"

export default function TableDetailsContent() {
  const [todos, setTodos] = useState<Todo[]>([])
  const [loading, setLoading] = useState(true)
  const [search, setSearch] = useState("")
  const [page, setPage] = useState(1)
  const [sortOrder, setSortOrder] = useState<"asc" | "desc">("desc")
  const [totalPages, setTotalPages] = useState(1)

  // Fetch todos
  useEffect(() => {
    async function loadTodos() {
      setLoading(true)

      try {
        const data = await getTodos(page, sortOrder)


        setTodos(data.data.todos)
        setTotalPages(data?.data?.todos?.pagination?.totalPages)
      } catch (error) {
        toast.error(
          error instanceof Error ? error.message : "Failed to load todos"
        )
      } finally {
        setLoading(false)
      }
    }

    loadTodos()
  }, [page, sortOrder])


  // Update todo
  async function handleUpdate(
    id: string,
    field: TodoField,
    value: string
  ) {
    try {
      await updateTodo(id, field, value)

      setTodos((current) =>
        current.map((todo) =>
          todo.id === id ? { ...todo, [field]: value } : todo
        )
      )

      toast.success("Todo updated")
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to update todo"
      )
      throw error
    }
  }

  // Delete todo
  async function handleDelete(id: string) {
    try {
      await deleteTodo(id)

      setTodos((current) => current.filter((todo) => todo.id !== id))

      toast.success("Todo deleted")
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to delete todo"
      )
      throw error
    }
  }

  return (
    <div className="space-y-4">
      <TableToolbar
        search={search}
        onSearch={(value) => {
          setSearch(value)
          setPage(1)
        }}
        sortOrder={sortOrder}
        onSort={() =>
          setSortOrder((current) =>
            current === "asc" ? "desc" : "asc"
          )
        }
      />

      <TableDetails
        todos={todos}
        loading={loading}
        onUpdate={handleUpdate}
        onDelete={handleDelete}
      />

      <TablePagination
        page={page}
        totalPages={totalPages}
        onPage={setPage}
      />
    </div>
  )
}