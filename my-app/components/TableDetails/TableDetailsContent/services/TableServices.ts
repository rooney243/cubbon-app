import { CreateTodo } from "../table"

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

const API_URL = process.env.NEXT_PUBLIC_API_TODO_URL  || ''

const LIMIT = 10

async function request(url: string, options?: RequestInit) {
  const response = await fetch(url, {
    ...options,
    credentials: "include",
  })

  if (!response.ok) {
    throw new Error("Something went wrong")
  }

  
  return response.json()
}

export async function getTodos(
  page: number,
  sortOrder: "asc" | "desc"
) {
  if (!API_URL) throw new Error("API URL is missing")

  const params = new URLSearchParams({
    page: String(page),
    limit: String(LIMIT),
    sortOrder,
  })

  return request(`${API_URL}?${params}`)
}

export async function createTodo(data: CreateTodo) {
  if (!API_URL) throw new Error("API URL is missing")


    console.log(data);
    
  return request(API_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  })
}

export async function updateTodo(
  id: string,
  field: TodoField,
  value: string
) {
  if (!API_URL) throw new Error("API URL is missing")

  return request(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ [field]: value }),
  })
}

export async function deleteTodo(id: string) {
  if (!API_URL) throw new Error("API URL is missing")

  return request(`${API_URL}/${id}`, {
    method: "DELETE",
  })
}