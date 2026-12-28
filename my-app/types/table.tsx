export type ColumnType = "TEXT" | "NUMBER" | "DATE" | "SELECT" | "BOOLEAN"

export type ColumnOption = {
  id: string
  value: string
  label: string
  position: number
}

export type ColumnItem = {
  id: string
  name: string
  type: ColumnType
  position: number
  visibility: boolean
  isRequired: boolean
  description?: string
  options?: ColumnOption[]
}

export type RecordValueItem = {
  id?: string
  columnId: string
  value: string | null
}

export type RecordRow = {
  id: string
  team?: {
    id: string
    name: string
    code: string
  } | null
  recordValues: RecordValueItem[]
}
