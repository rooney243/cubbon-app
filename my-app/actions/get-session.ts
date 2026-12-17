import "server-only"
import { cookies } from "next/headers"

export async function getSession() {
  const cookieStore = await cookies()

console.log(
  "SESSION COOKIES:",
  cookieStore.getAll().map((cookie) => cookie.name)
)

  const cookieHeader = cookieStore
    .getAll()
    .map(({ name, value }) => `${name}=${value}`)
    .join("; ")

  const res = await fetch(
    `${process.env.NEXT_PUBLIC_API_URL}/api/auth/get-session`,
    {
      headers: {
        Cookie: cookieHeader,
      },
      cache: "no-store",
    }
  )

  if (!res.ok) return null

  return res.json()
}