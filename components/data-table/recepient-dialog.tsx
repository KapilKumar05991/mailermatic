"use client"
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
import { useTableStore } from "@/store/table-store"
import { SubmitEvent, useState } from "react"
import { toast } from "sonner"

export function AddRecepientDialog() {
    const { fields,addData } = useTableStore(state => state)
    const [form,setForm] = useState({})

    function onSumbit(e: SubmitEvent<HTMLFormElement>) {
        e.preventDefault()
        addData(form)
        toast.success("Added")
    }

    function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
        setForm({...form,[e.target.name]:e.target.value})
    }
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button>Add Row</Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-sm">
                <DialogHeader>
                    <DialogTitle>Add Recepient</DialogTitle>
                    <DialogDescription>
                        Add Recepient manually
                    </DialogDescription>
                </DialogHeader>
                <form onSubmit={onSumbit}>
                    <FieldGroup>
                        {fields.map((field) => (
                            <Field key={field}>
                                <Label htmlFor={field}>{field}</Label>
                                <Input id={field} onChange={handleChange} required placeholder={`Enter ${field}`} name={field} />
                            </Field>
                        ))}

                        <div className="flex justify-end gap-3">
                            <Button type="submit">Add</Button>
                            <DialogClose asChild>
                                <Button variant="outline">Cancel</Button>
                            </DialogClose>
                        </div>
                    </FieldGroup>
                </form>
            </DialogContent>
        </Dialog>
    )
}
