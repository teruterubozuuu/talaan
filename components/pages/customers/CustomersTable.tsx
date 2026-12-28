"use client";
import React, { useState } from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { CircleChevronsUp,CreditCard, NotepadText, Phone, SquarePen, TextAlignJustify, TrashIcon } from 'lucide-react'
import { CustomerRow } from '@/lib/schema/customers.schema'
import { Button } from '@/components/ui/button';

export default function CustomersTable({ customersList }: { customersList: CustomerRow[] }) {
    const tableHead = [
        { id: "name", label: "Full name", icon: <TextAlignJustify size={18} /> },
        { id: "balance", label: "Balance", icon: <CreditCard size={18} /> },
        { id: "phone", label: "Phone", icon: <Phone size={18} /> },
        { id: "notes", label: "Notes", icon: <NotepadText size={18} /> },
        { id: "actions", label: "Actions", icon: <CircleChevronsUp size={18} /> },
    ]
    return (
        <div className='overflow-hidden border rounded-lg md:flex hidden'>
            <Table>
                <TableHeader className='bg-muted sticky top-0 z-10'>
                    <TableRow>
                        {tableHead.map((head) => (
                            <TableHead key={head.id}>
                                <span className='flex gap-3 items-center'>{head.icon} {head.label}</span>
                            </TableHead>
                        ))}
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {customersList.map((customer) => (
                        <TableRow key={customer.id}>
                            <TableCell>{customer.name}</TableCell>
                            <TableCell>Php {customer.balance.toFixed(2) ?? 0.00}</TableCell>
                            <TableCell>{customer.mobile_number}</TableCell>
                            <TableCell>{customer.notes}</TableCell>
                            <TableCell className='flex gap-3 items-center'>
                                <Button variant="outline" className="cursor-pointer"><SquarePen/></Button>
                                <Button variant="outline" className="cursor-pointer"><TrashIcon/></Button>
                            </TableCell>
                        </TableRow>
                    ))
                    }
                </TableBody>
            </Table>
        </div>
    )
}
