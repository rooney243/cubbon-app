"use client"

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

type ColumnType = "TEXT" | "NUMBER" | "DATE" | "SELECT" | "BOOLEAN"

type Props = {
  value: ColumnType
  onChange: (value: ColumnType) => void
}

export default function ColumnTypeSelect({ value, onChange }: Props) {
  return (
    <Select value={value} onValueChange={(value) => onChange(value as ColumnType)}>
      <SelectTrigger className="w-full">
        <SelectValue placeholder="Select column type" />
      </SelectTrigger>

      <SelectContent>
        <SelectItem value="TEXT">Text</SelectItem>
        <SelectItem value="NUMBER">Number</SelectItem>
        <SelectItem value="DATE">Date</SelectItem>
        <SelectItem value="SELECT">Select</SelectItem>
        <SelectItem value="BOOLEAN">Boolean</SelectItem>
      </SelectContent>
    </Select>
  )
}