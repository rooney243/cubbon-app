import "server-only"
import { cookies } from "next/headers"

export async function getSession() {
  const cookieStore = await cookies()

  const cookieHeader = cookieStore
    .getAll()
    .map(({ name, value }) => `${name}=${value}`)
    .join("; ")

  console.log("SESSION COOKIES:", cookieStore.getAll().map(c => c.name))

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/auth/get-session`,
    {
      headers: {
        Cookie: cookieHeader,
      },
      cache: "no-store",
    }
  )

  console.log("SESSION STATUS:", res.status)

  const result = await res.json()

  console.log("SESSION RESULT:", result)

  return result
}