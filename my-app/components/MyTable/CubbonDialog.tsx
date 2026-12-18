import { Button } from "@/components/ui/button"
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Field, FieldGroup } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Plus } from "lucide-react"
import { Textarea } from "../ui/textarea"

export default function CubbonDialog() {
  return (
    <Dialog>
      <form>
       <DialogTrigger
    render={
      <Button className="hidden sm:inline-flex">
        <Plus className="size-4" />
        Add Record
      </Button>
    }
  />

  <DialogTrigger
    render={
      <Button
        size="icon"
        className="fixed bottom-6 right-6 z-50 size-12 rounded-full shadow-lg sm:hidden"
      >
        <Plus className="size-5" />
      </Button>
    }
  />
        <DialogContent className="sm:max-w-md">
  <DialogHeader>
    <DialogTitle>Add New Record</DialogTitle>
    <DialogDescription>
      Enter the details of the new record below.
    </DialogDescription>
  </DialogHeader>

  <FieldGroup>
    <Field>
      <Label htmlFor="trid">TR-ID</Label>
      <Input
        id="trid"
        name="trid"
        placeholder="Enter TR-ID"
      />
    </Field>

    <Field>
      <Label htmlFor="startPoint">Start Point</Label>
      <Input
        id="startPoint"
        name="startPoint"
        placeholder="Enter start point"
      />
    </Field>

<Field>
  <Label htmlFor="describe">Describe</Label>
  <Textarea
    id="describe"
    name="describe"
    placeholder="Enter description"
    rows={4}
    className="max-h-40"
  />
</Field>
  </FieldGroup>

  <DialogFooter>
    <DialogClose render={<Button variant="outline">Cancel</Button>} />
    <Button type="submit">Add Record</Button>
  </DialogFooter>
</DialogContent>
      </form>
    </Dialog>
  )
}
