"use client"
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
import { Button } from "@/components/ui/button";
import { Field, FieldError, FieldGroup, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { createCampaignSchema } from "@/schemas/zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import z from "zod";
import { useTransition } from "react";
import { createCampaign } from "@/app/actions/campaign/action";
import { toast } from "sonner";
import { useRouter } from "next/navigation";


export function CreateCampaignDialog() {
    
    const router = useRouter()
    const [isPending, startTransition] = useTransition()
    const form = useForm<z.infer<typeof createCampaignSchema>>({
        resolver: zodResolver(createCampaignSchema),
        defaultValues: {
            name: "untitled"
        }
    })

    function onSubmit(data: z.infer<typeof createCampaignSchema>) {
        startTransition(async () => {
            const res = await createCampaign(data)
            if(res.success){
                toast.success(res.message)
                router.replace(`/dashboard/campaigns/${res.data?.id}`)
            }else{
                toast.error(res.error)
            }
        })
   
    }

    return (
        <Dialog onOpenChange={() => { form.reset() }}>
            <DialogTrigger asChild>
                <Button className="cursor-pointer">
                    New Campaign
                </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-sm">
                <DialogHeader>
                    <DialogTitle>Create New Campaign</DialogTitle>
                    <DialogDescription>
                        Give your campaign a name and fire email to clients.
                    </DialogDescription>
                </DialogHeader>

                <form onSubmit={form.handleSubmit(onSubmit)} id="create-form">
                    <FieldGroup>
                        <Controller
                            control={form.control}
                            name="name"
                            render={({ field, fieldState }) => (
                                <Field>
                                    <FieldLabel htmlFor="name">Name</FieldLabel>
                                    <Input {...field} id="name" placeholder="Enter campaign name" />
                                    {fieldState.error && (
                                        <FieldError>{fieldState.error.message}</FieldError>
                                    )}
                                </Field>
                            )}
                        />
                        <div className="flex justify-end gap-3">
                            <Button disabled={isPending} className="cursor-pointer" form="create-form" type="submit">Create</Button>
                            <DialogClose asChild>
                                <Button className="cursor-pointer" variant="outline">Cancel</Button>
                            </DialogClose>
                        </div>
                    </FieldGroup>
                </form>
            </DialogContent>
        </Dialog>
    )
}
