import { Button } from '@/components/ui/button';
import { Dialog, DialogClose, DialogContent, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Field, FieldGroup, FieldLabel, FieldSet } from '@/components/ui/field'
import { Input } from '@/components/ui/input'
import React from 'react'

export default function AddCustomersDialog() {
    const fieldItems = [
        {id: "full-name", type:"text", label: "Full name", placeholder: "Juan Dela Cruz"},
        {id: "mobile-number", type: "tel", label: "Phone", placeholder: "+63-9957-***-***"},
        {id: "notes",type:"text", label: "Notes", placeholder: "Ilang araw na to di nagbabayad ng utang eh"}
    ];

  return (
    <Dialog>
        <DialogTrigger render={<Button className="cursor-pointer"/>}>
            + Add Customers
        </DialogTrigger>
        <DialogContent>
           <DialogHeader>
                <DialogTitle>Add Customers</DialogTitle>
           </DialogHeader>
           
           <form>
            <FieldGroup>
                <FieldSet>
                    <FieldGroup>
                        {fieldItems.map((item)=>(
                            <Field key={item.id}>
                                <FieldLabel htmlFor={item.id}>{item.label}</FieldLabel>
                                <Input id={item.id} placeholder={item.placeholder} required={item.id !== "notes"} />
                            </Field>
                        ))}
                    </FieldGroup>
                </FieldSet>
            </FieldGroup>
           </form>

            <DialogFooter>
                <DialogClose render={<Button variant="outline" className="cursor-pointer"/>}>
                    Cancel
                </DialogClose>
                <Button className="cursor-pointer">
                    Submit
                </Button>
            </DialogFooter>
        </DialogContent>
    </Dialog>
  )
}
