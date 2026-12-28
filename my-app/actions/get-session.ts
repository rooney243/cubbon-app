import "server-only"
import { cookies } from "next/headers"

export async function getSession() {
  try {
    const cookieStore = await cookies()
console.log("COOKIE NAMES:", cookieStore.getAll().map(c => c.name))
    const cookieHeader = cookieStore
      .getAll()
      .map(({ name, value }) => `${name}=${value}`)
      .join("; ")

    console.log("SESSION COOKIES:", cookieStore.getAll().map(c => c.name))

    const res = await fetch(
      // `${process.env.NEXT_PUBLIC_API_URL}/api/auth/get-session`,
"https://cubbon-app.onrender.com/api/auth/get-session",
      {
        headers: {
          Cookie: cookieHeader,
        },
        cache: "no-store",
      }
    )

    console.log("SESSION STATUS:", res.status)

    if (!res.ok) {
      console.error("SESSION REQUEST FAILED:", res.status, res.statusText)
      return null
    }

    const result = await res.json()

    console.log("SESSION RESULT:", result)

    return result

  } catch (error) {
    console.error("GET SESSION ERROR:", error)
    return null
  }
}