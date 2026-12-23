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
import { Field, FieldGroup, FieldLabel } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Plus } from "lucide-react"

export function DialogDemo() {
  return (
    <Dialog>
      <form>
        <DialogTrigger render={
          <Button variant="outline">
            <Plus className="size-4" />
            Create table
          </Button>
        } />

        <DialogContent className="sm:max-w-sm">
          <DialogHeader>
            <DialogTitle>Create table</DialogTitle>
            <DialogDescription>
              Enter a name for your new table.
            </DialogDescription>
          </DialogHeader>

          <FieldGroup>
            <Field>
              <FieldLabel htmlFor="table-name">Table name</FieldLabel>
              <Input
                id="table-name"
                name="name"
                placeholder="Enter table name"
                required
              />
            </Field>
          </FieldGroup>

          <DialogFooter>
            <DialogClose render={
              <Button variant="outline">Cancel</Button>
            } />
            <Button type="submit">Create table</Button>
          </DialogFooter>
        </DialogContent>
      </form>
    </Dialog>
  )
}

export default DialogDemo