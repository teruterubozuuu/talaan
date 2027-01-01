"use client";
import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer';
import { Field, FieldGroup, FieldLabel, FieldSet } from '@/components/ui/field';
import { Input } from '@/components/ui/input';
import { CustomerRow, CustomerRowSchema, CustomersSchema } from '@/lib/schema/customers.schema';
import { SquarePen } from 'lucide-react'
import { Dispatch, SetStateAction, SubmitEvent, useState } from 'react'
import { toast } from 'sonner';

type EditCustomerProps = {
    mode: string;
    customersList: CustomerRow[];
    setCustomersList: Dispatch<SetStateAction<CustomerRow[]>>;
    customerId: string;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
}

const EditCustomerSchema = CustomerRowSchema.pick({
    id: true,
    name: true,
    mobile_number: true,
    notes: true,
});

export default function EditCustomer({ mode, customersList, setCustomersList, customerId, open, onOpenChange }: EditCustomerProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [dialogOpen, setDialogOpen] = useState(false);

    const customer = customersList.find((c) => c.id === customerId);

    const fieldItems = [
        { id: "full-name", name: "name", type: "text", label: "Full name", placeholder: "Juan Dela Cruz", default: customer?.name },
        { id: "mobile-number", name: "mobile_number", type: "tel", label: "Phone", placeholder: "+63-9957-***-***", default: customer?.mobile_number },
        { id: "notes", name: "notes", type: "text", label: "Notes", placeholder: "Ilang araw na to di nagbabayad ng utang eh", default: customer?.notes },
    ];

    async function updateCustomer(formData: FormData) {
        const res = await fetch("/api/customers", {
            method: "PATCH",
            body: formData
        });

        if (!res.ok) {
            const body = await res.json().catch(() => null);
            throw new Error(body?.message ?? "Could not update the customer's details.");
        }

        return res.json().catch(() => null);
    }

    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);
        formData.append("id", customerId);

        const parsedResult = EditCustomerSchema.safeParse(Object.fromEntries(formData));

        if (!parsedResult.success) {
            toast.error(parsedResult.error.issues[0].message);
            console.log(parsedResult.error.issues);
            return;
        }

        setIsLoading(true);
        try {
            const request = updateCustomer(formData);

            toast.promise(request, {
                loading: "Updating record...",
                success: "Record updated",
                error: (err) => err instanceof Error ? err.message : "Network error. Check your connection"
            });

            const result = await request;

            const updated = result?.data ?? result;

            if (updated) {
                setCustomersList((prev) => prev.map((c) => (c.id === updated.id ? updated : c)));
            }

            form.reset();
            setDialogOpen(false);
            onOpenChange?.(false);
            setIsLoading(false);
        } catch (error) {
            console.error("Failed to update customer record: ", error);
        } finally {
            setIsLoading(false);
        }
    }

    if (mode === "card") {
        return (
                <Drawer swipeDirection="down" open={open} onOpenChange={onOpenChange}>
                    <DrawerContent>
                        <DrawerHeader className='p-4'>
                            <DrawerTitle>Edit Customer</DrawerTitle>
                            <DrawerDescription>Make changes to a customer record</DrawerDescription>
                        </DrawerHeader>
                        <form className='p-4' id='edit-customers-form' name='edit-customers-form' onSubmit={handleSubmit}>
                            <FieldGroup>
                                <FieldSet>
                                    <FieldGroup>
                                        {fieldItems.map((item) => (
                                            <Field key={item.id}>
                                                <FieldLabel htmlFor={item.id}>{item.label}</FieldLabel>
                                                <Input id={item.id} type={item.type} name={item.name} placeholder={item.placeholder} defaultValue={item.default} required={item.id === "full-name"} />
                                            </Field>
                                        ))}
                                    </FieldGroup>
                                </FieldSet>
                            </FieldGroup>
                        </form>
                        <DrawerFooter>
                            <Button type="submit" disabled={isLoading} className="cursor-pointer" form='edit-customers-form'>
                                Submit
                            </Button>
                            <DrawerClose render={<Button variant="outline" className="cursor-pointer" />}>
                                Cancel
                            </DrawerClose>
                        </DrawerFooter>
                    </DrawerContent>
                </Drawer>
        )
    }

    return (
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger render={<Button variant="outline" className="cursor-pointer" />}>
                <SquarePen />
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Edit customer</DialogTitle>
                    <DialogDescription>Make changes to a customer record</DialogDescription>
                </DialogHeader>

                <form id="edit-customers-form" onSubmit={handleSubmit}>
                    <FieldGroup>
                        <FieldSet>
                            <FieldGroup>
                                {fieldItems.map((item) => (
                                    <Field key={item.id}>
                                        <FieldLabel htmlFor={item.id}>{item.label}</FieldLabel>
                                        <Input id={item.id} type={item.type} name={item.name} placeholder={item.placeholder} defaultValue={item.default} required={item.id === "full-name"} />
                                    </Field>
                                ))}
                            </FieldGroup>
                        </FieldSet>
                    </FieldGroup>
                </form>

                <DialogFooter>
                    <DialogClose render={<Button variant="outline" className="cursor-pointer" />}>
                        Cancel
                    </DialogClose>
                    <Button type="submit" disabled={isLoading} className="cursor-pointer" form='edit-customers-form'>
                        Submit
                    </Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
