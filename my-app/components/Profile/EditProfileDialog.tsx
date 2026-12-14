"use client"

import { useForm, Controller } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { z } from "zod"
import { Pencil, Camera } from "lucide-react"

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"

import {
  Field,
  FieldLabel,
  FieldError,
} from "@/components/ui/field"

import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Separator } from "@/components/ui/separator"
import { authClient } from "@/lib/auth-client"

const profileSchema = z.object({
  name: z.string().min(3, "Name must be at least 3 characters"),
  email: z.email("Invalid email address"),
})

type ProfileFormValues = z.infer<typeof profileSchema>


export default function EditProfileDialog() {

    const {data} = authClient.useSession()

    const form = useForm<ProfileFormValues>({
    resolver: zodResolver(profileSchema),
    values: {
      name: data?.user.name || "",
      email: data?.user.email || "",
    },
  })

  function onSubmit(values: ProfileFormValues) {
    console.log(values)
  }

  return (
    <Dialog>
     <DialogTrigger
  render={
    <Button variant="outline">
      <Pencil />
      Edit Profile
    </Button>
  }
/>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Profile</DialogTitle>
          <DialogDescription>
            Update your personal information.
          </DialogDescription>
        </DialogHeader>

        <Separator />

        <div className="flex items-center gap-4">
          <Avatar className="size-16">
 <AvatarFallback className="text-lg font-semibold">
             {data?.user.name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .toUpperCase()}
          </AvatarFallback>          </Avatar>

          <Button type="button" variant="outline" size="sm" >
            <Camera />
            Change Photo
          </Button>
        </div>

        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
          <Controller
            control={form.control}
            name="name"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="name">Full Name</FieldLabel>
                <Input
                  {...field}
                  id="name"
                  placeholder="Your name"
                  aria-invalid={fieldState.invalid}
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />

          <Controller
            control={form.control}
            name="email"
            render={({ field, fieldState }) => (
              <Field data-invalid={fieldState.invalid}>
                <FieldLabel htmlFor="email">Email Address</FieldLabel>
                <Input
                  {...field}
                  id="email"
                  type="email"
                  placeholder="Your email"
                  aria-invalid={fieldState.invalid}
                />
                <FieldError errors={[fieldState.error]} />
              </Field>
            )}
          />

          <Separator />

          <div className="flex justify-end gap-2">
            <DialogClose
  render={
    <Button type="button" variant="outline">
      Cancel
    </Button>
  }
/>

            <Button type="submit">Save Changes</Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  )
}