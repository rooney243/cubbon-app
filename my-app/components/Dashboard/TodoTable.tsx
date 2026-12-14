"use client"

import { useEffect, useState } from "react"
import { toast } from "sonner"

import TodoTableToolbar from "./TodoTableToolbar"
import TodoTablePagination from "./TodoTablePagination"
import TodoTableContent from "./TodoTableContent"
import { Todo, TodoField } from "./TodoTableColumns"
import { CreateTodo } from "./TodoCreateRow"

import {
  getTodos,
  createTodo,
  updateTodo,
  deleteTodo,
} from "./services/TodoServices"

export default function TodoTable({
  creating,
  onCreatingChange,
}: {
  creating: boolean
  onCreatingChange: (value: boolean) => void
}) {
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

  // Create todo
  async function handleCreate(data: CreateTodo) {
    try {
        console.log('workinggggggggggggggg!');
        
      const result = await createTodo(data)

      setTodos((current) => [result.data, ...current])
      onCreatingChange(false)

      toast.success("Todo created")
    } catch (error) {
      toast.error(
        error instanceof Error ? error.message : "Failed to create todo"
      )
      throw error
    }
  }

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
      <TodoTableToolbar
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

      <TodoTableContent
        todos={todos}
        loading={loading}
        creating={creating}
        onCancelCreate={() => onCreatingChange(false)}
        onCreate={handleCreate}
        onUpdate={handleUpdate}
        onDelete={handleDelete}
      />

      <TodoTablePagination
        page={page}
        totalPages={totalPages}
        onPage={setPage}
      />
    </div>
  )
}