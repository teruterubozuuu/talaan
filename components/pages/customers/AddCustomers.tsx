"use client";
import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Drawer, DrawerClose, DrawerContent, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer';
import { Field, FieldGroup, FieldLabel, FieldSet } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import { toast } from '@/components/ui/toast';
import { Customers, CustomersSchema } from '@/lib/schema/customers.schema';
import { createClient } from '@/utils/supabase/client';
import { AddCustomersProps } from '@/utils/types/customers';
import { SubmitEvent, useState } from 'react'

export default function AddCustomers({ setCustomersList }: AddCustomersProps) {
    const [isLoading, setIsLoading] = useState(false);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [drawerOpen, setDrawerOpen] = useState(false);

    const fieldItems = [
        { id: "full-name", name: "name", type: "text", label: "Full name", placeholder: "Juan Dela Cruz" },
        { id: "mobile-number", name: "mobile_number", type: "tel", label: "Phone", placeholder: "+63-9957-***-***" },
        { id: "notes", name: "notes", type: "text", label: "Notes", placeholder: "Ilang araw na to di nagbabayad ng utang eh" },
    ];

    async function saveCustomer(formData: FormData) {
        const res = await fetch("/api/customers", {
            method: "POST",
            body: formData,
        });

        if (!res.ok) {
            const body = await res.json().catch(() => null);
            throw new Error(body?.message ?? "Could not save the customer's details.");
        }

        return res.json().catch(() => null);
    }

    const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
        e.preventDefault();
        const form = e.currentTarget;
        const formData = new FormData(form);

        const parsedResult = CustomersSchema.safeParse(Object.fromEntries(formData));

        if (!parsedResult.success) {
            toast.add({
                type: "error",
                description: parsedResult.error.issues[0].message,
            });
            return;
        }

        setIsLoading(true);
        try {
            const result = await toast.promise(saveCustomer(formData), {
                loading: "Adding Customer...",
                success: "Customer added",
                error: (err) => err instanceof Error ? err.message : "Network error. Check your connection."
            });

            const created = result?.data ?? result;

            if (created) {
                setCustomersList((prev) => [created, ...prev]);
            }
            
            form.reset();
            setDialogOpen(false);
            setDrawerOpen(false);
        } catch (error) {
            console.error("Failed to submit form: ", error);
        } finally {
            setIsLoading(false);
        }
    }

    return (
        <>
            {/***
     * Desktop View
     */}
            <div className='md:flex hidden'>
                <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                    <DialogTrigger render={<Button className="cursor-pointer" />}>
                        + Add Customers
                    </DialogTrigger>
                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add Customers</DialogTitle>
                        </DialogHeader>

                        <form id="add-customers-form" onSubmit={handleSubmit}>
                            <FieldGroup>
                                <FieldSet>
                                    <FieldGroup>
                                        {fieldItems.map((item) => (
                                            <Field key={item.id}>
                                                <FieldLabel htmlFor={item.id}>{item.label}</FieldLabel>
                                                <Input id={item.id} type={item.type} name={item.name} placeholder={item.placeholder} required={item.id === "full-name"} />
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
                            <Button type="submit" disabled={isLoading} className="cursor-pointer" form='add-customers-form'>
                                Submit
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>
            </div>

            {/**
     * Mobile View
     */}
            <div className='md:hidden'>
                <Drawer open={drawerOpen} onOpenChange={setDrawerOpen} swipeDirection="down">
                    <DrawerTrigger render={<Button className="cursor-pointer" />}>
                        + Add
                    </DrawerTrigger>
                    <DrawerContent>
                        <DrawerHeader className='p-4'>
                            <DrawerTitle>Add Customers</DrawerTitle>
                        </DrawerHeader>
                        <form className='p-4' id='add-customers-form' onSubmit={handleSubmit}>
                            <FieldGroup>
                                <FieldSet>
                                    <FieldGroup>
                                        {fieldItems.map((item) => (
                                            <Field key={item.id}>
                                                <FieldLabel htmlFor={item.id}>{item.label}</FieldLabel>
                                                <Input id={item.id} type={item.type} name={item.name} placeholder={item.placeholder} required={item.id === "full-name"} />
                                            </Field>
                                        ))}
                                    </FieldGroup>
                                </FieldSet>
                            </FieldGroup>
                        </form>

                        <DrawerFooter>
                            <Button type="submit" disabled={isLoading} className="cursor-pointer" form='add-customers-form'>
                                Submit
                            </Button>
                            <DrawerClose render={<Button variant="outline" className="cursor-pointer" />}>
                                Cancel
                            </DrawerClose>
                        </DrawerFooter>
                    </DrawerContent>
                </Drawer>
            </div>
        </>
    )
}
