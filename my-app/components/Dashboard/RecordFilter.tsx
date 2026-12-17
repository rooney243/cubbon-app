'use client'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useRouter, usePathname, useSearchParams } from "next/navigation"

type FilterKey = "zone" | "feeder" | "team"
interface RecordFilterProps {
  items: { label: string; value: string }[]
  paramKey: FilterKey
}

export default function RecordFilter({items,paramKey}: RecordFilterProps) {
  

const router = useRouter()
const pathname = usePathname()
const searchParams = useSearchParams()

const currentValue = searchParams.get(paramKey) ?? "all"

const handleChange = (value: string | null) => {
  const params = new URLSearchParams(searchParams.toString())
  if (!value || value === "all") {
    params.delete(paramKey)
  } else {
    params.set(paramKey, value )
  }
params.delete("page")
const query = params.toString()
router.replace(query ? `${pathname}?${query}` : pathname)

}
    return (
    <Select items={items} value={currentValue} onValueChange={handleChange}>
      <SelectTrigger className="w-full max-w-48">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          {items.map((item) => (
            <SelectItem key={item.value} value={item.value}>
              {item.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
