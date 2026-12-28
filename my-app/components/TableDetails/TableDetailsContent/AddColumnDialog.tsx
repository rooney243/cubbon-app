// "use client"

// import { useState } from "react"
// import { useForm, useFieldArray } from "react-hook-form"

// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog"

// import { Button } from "@/components/ui/button"
// import { Input } from "@/components/ui/input"
// import { useParams } from "next/navigation"
// import { Plus } from "lucide-react"

// type ColumnType = "TEXT" | "NUMBER" | "DATE" | "SELECT" | "BOOLEAN"

// type FormData = {
//   name: string
//   description: string
//   type: ColumnType
//   isRequired: boolean
//   visibility: boolean
//   options: {
//     value: string
//     label: string
//   }[]
// }


// export function AddColumnDialog() {
//   const [open, setOpen] = useState(false)
//   const [error, setError] = useState("")
//   const [loading, setLoading] = useState(false)

//   const {
//     register,
//     control,
//     handleSubmit,
//     watch,
//     reset,
//   } = useForm<FormData>({
//     defaultValues: {
//       name: "",
//       description: "",
//       type: "TEXT",
//       isRequired: false,
//       visibility: true,
//       options: [{ value: "", label: "" }],
//     },
//   })

//   const { fields, append, remove } = useFieldArray({
//     control,
//     name: "options",
//   })

//   const type = watch("type")
//   const {tableId}=useParams()
//   const onSubmit = async (data: FormData) => {
//     try {
//       setLoading(true)
//       setError("")

//       const res = await fetch("${process.env.NEXT_PUBLIC_API_URL}/api/column", {
//         method: "POST",
//         credentials: "include",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify({
//           tableId,
//           name: data.name,
//           description: data.description,
//           type: data.type,
//           isRequired: data.isRequired,
//           visibility: data.visibility,
//           options:
//             data.type === "SELECT"
//               ? data.options.map((option, index) => ({
//                   ...option,
//                   position: index,
//                 }))
//               : [],
//         }),
//       })

//       const result = await res.json()

//       if (!res.ok) {
//         throw new Error(result.message || "Failed to create column")
//       }

//       reset()
//       setOpen(false)
//     } catch (err) {
//       setError(
//         err instanceof Error ? err.message : "Something went wrong"
//       )
//     } finally {
//       setLoading(false)
//     }
//   }

//   return (
//     <Dialog open={open} onOpenChange={setOpen}>
//      <DialogTrigger render={<Button variant="outline" className="w-full">
//                 <Plus />
//                 Add Column
//               </Button>} />

//       <DialogContent>
//         <DialogHeader>
//           <DialogTitle>Add Column</DialogTitle>
//         </DialogHeader>

//         <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//           <Input
//             placeholder="Column name"
//             {...register("name", { required: true })}
//           />

//           <Input
//             placeholder="Description"
//             {...register("description", { required: true })}
//           />

//           <select {...register("type")}>
//             <option value="TEXT">Text</option>
//             <option value="NUMBER">Number</option>
//             <option value="DATE">Date</option>
//             <option value="SELECT">Select</option>
//             <option value="BOOLEAN">Boolean</option>
//           </select>

//           <label>
//             <input type="checkbox" {...register("isRequired")} />
//             Required
//           </label>

//           <label>
//             <input type="checkbox" {...register("visibility")} />
//             Visible
//           </label>

//           {type === "SELECT" && (
//             <div className="space-y-2">
//               {fields.map((field, index) => (
//                 <div key={field.id} className="flex gap-2">
//                   <Input
//                     placeholder="Value"
//                     {...register(`options.${index}.value`, {
//                       required: true,
//                     })}
//                   />

//                   <Input
//                     placeholder="Label"
//                     {...register(`options.${index}.label`, {
//                       required: true,
//                     })}
//                   />

//                   <Button
//                     type="button"
//                     variant="destructive"
//                     onClick={() => remove(index)}
//                   >
//                     Remove
//                   </Button>
//                 </div>
//               ))}

//               <Button
//                 type="button"
//                 variant="outline"
//                 onClick={() => append({ value: "", label: "" })}
//               >
//                 Add Option
//               </Button>
//             </div>
//           )}

//           {error && <p className="text-sm text-red-500">{error}</p>}

//           <Button type="submit" disabled={loading}>
//             {loading ? "Creating..." : "Create Column"}
//           </Button>
//         </form>
//       </DialogContent>
//     </Dialog>
//   )
// }

"use client"

import { useState } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import FormEmbeddedColumnAdd from "./FormEmbeddedColumnAdd"


type AddColumnDialogProps = {
  embedded?: boolean
  onSuccess?: () => void
  onCancel?: () => void
}

export function AddColumnDialog({
  embedded = false,
  onSuccess,
  onCancel,
}: AddColumnDialogProps) {
  const [open, setOpen] = useState(false)


  if (embedded) {
    return <FormEmbeddedColumnAdd setOpen={setOpen}  onSuccess={onSuccess} onCancel={onCancel} />
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        render={
          <Button variant="outline" className="w-full">
            <Plus />
            Add Column
          </Button>
        }
      />

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Add Column</DialogTitle>
        </DialogHeader>

        <FormEmbeddedColumnAdd  setOpen={setOpen} onSuccess={onSuccess} onCancel={onCancel}/>
      </DialogContent>
    </Dialog>
  )
}