"use client";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from '@/components/ui/alert-dialog'
import { Button } from '@/components/ui/button'
import { Dialog, DialogTrigger } from '@/components/ui/dialog'
import { Drawer, DrawerClose, DrawerContent, DrawerDescription, DrawerFooter, DrawerHeader, DrawerTitle, DrawerTrigger } from '@/components/ui/drawer'
import { FieldGroup, FieldSet } from '@/components/ui/field'
import { CustomerRow } from '@/lib/schema/customers.schema';
import { PenSquare, SquarePen, TrashIcon } from 'lucide-react'
import React, { Dispatch, SetStateAction, useState } from 'react'
import { toast } from 'sonner';

type DeleteCustomerProps = {
    mode: string;
    customerId: string;
    open?: boolean;
    onOpenChange?: (open: boolean) => void;
    setCustomersList: Dispatch<SetStateAction<CustomerRow[]>>;
}

export default function DeleteCustomer({ mode, customerId, setCustomersList, open, onOpenChange }: DeleteCustomerProps) {
    const [dialogOpen, setDialogOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);

    async function deleteCustomer(id: string) {
        const res = await fetch("/api/customers", {
            method: "DELETE",
            body: JSON.stringify({ customerId: id })
        });

        if (!res.ok) {
            const body = await res.json().catch(() => null);
            throw new Error(body?.message ?? "Could not delete customer's record");
        };

        return res.json().catch(() => null);
    }

    const handleDelete = async () => {
        setIsLoading(true);
        try {
            const request = deleteCustomer(customerId);

            toast.promise(request, {
                loading: "Deleting record...",
                success: "Record has been deleted",
                error: (err) => err instanceof Error ? err.message : "Network error."
            });

            await request;
            setCustomersList((prev) => prev.filter((c) => c.id !== customerId));

            onOpenChange?.(false);
            setIsLoading(false);
        } catch (error) {
            console.error("Failed to delete customer record: ", error);
        } finally{
            setIsLoading(false);
        }
    }

    if (mode === "card") {
        return (
            <Drawer swipeDirection="down" open={open} onOpenChange={onOpenChange}>
                <DrawerContent>
                    <DrawerHeader className='p-4'>
                        <DrawerTitle>Are you absolutely sure?</DrawerTitle>
                        <DrawerDescription>This actions cannot be undone. This will permanently delete this customer record in your account.</DrawerDescription>
                    </DrawerHeader>
                    <DrawerFooter>
                        <Button className="cursor-pointer" onClick={handleDelete} disabled={isLoading}>
                            Continue
                        </Button>
                        <DrawerClose render={<Button variant="outline" className="cursor-pointer" />} disabled={isLoading}>
                            Cancel
                        </DrawerClose>
                    </DrawerFooter>
                </DrawerContent>
            </Drawer>
        )
    }
    return (
        <AlertDialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <AlertDialogTrigger onClick={(e) => e.stopPropagation()} render={<Button variant="outline" className="flex items-center gap-2 p-2" />}>
                <TrashIcon />
            </AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader>
                    <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                    <AlertDialogDescription>This actions cannot be undone. This will permanently delete this customer record in your account.</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                    <AlertDialogCancel className="cursor-pointer" disabled={isLoading}>Cancel</AlertDialogCancel>
                    <AlertDialogAction className="cursor-pointer" onClick={handleDelete} disabled={isLoading}>Continue</AlertDialogAction>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}
