"use client"

import { useRouter, useSearchParams } from "next/navigation"
import { Save, RotateCcw } from "lucide-react"

import { Button } from "@/components/ui/button"


export default function AssignmentActions() {
  const router = useRouter()
  const searchParams = useSearchParams()

  const teamIds =
    searchParams.get("teams")?.split(",").filter(Boolean) || []

  const tableId = searchParams.get("table") || ""

const handleReset = () => {
  const params = new URLSearchParams(searchParams.toString())

  params.delete("teams")
  params.delete("table")

  const query = params.toString()

  router.replace(
    query ? `?${query}` : window.location.pathname,
    { scroll: false }
  )
}

  const handleSave = async() => {    
    console.log({ teamIds, tableId })
try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/api/table/${tableId}/teams`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          credentials: "include",
          body: JSON.stringify({ teamIds }),
        }
      )

      const data = await res.json()

      if (!res.ok) {
        throw new Error(data.message || "Failed to assign teams")
      }

      console.log(data)
      
    } catch (err) {
      console.error(err)
    }
  }

  

  return (
    <div className="flex items-center justify-end gap-2">
      <Button
        type="button"
        variant="outline"
        onClick={handleReset}
        disabled={teamIds.length === 0}
      >
        <RotateCcw className="mr-2 size-4" />
        Reset
      </Button>

      <Button
        type="button"
        onClick={handleSave}
        disabled={teamIds.length === 0 || !tableId}
      >
        <Save className="mr-2 size-4" />
        Save
      </Button>
    </div>
  )
}