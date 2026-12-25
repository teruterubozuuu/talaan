import React from 'react'
import { Table, TableBody, TableCaption, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { CreditCard, NotepadText, Phone, TextAlignJustify } from 'lucide-react'

export default function CustomersTable() {
    const tableHead = [
        { id: "name", label: "Full name", icon: <TextAlignJustify size={18} /> },
        { id: "balance", label: "Balance", icon: <CreditCard size={18} /> },
        { id: "phone", label: "Phone", icon: <Phone size={18} /> },
        { id: "notes", label: "Notes", icon: <NotepadText size={18} /> },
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
                    <TableRow>
                        <TableCell>None</TableCell>
                        <TableCell>None</TableCell>
                        <TableCell>None</TableCell>
                        <TableCell>None</TableCell>
                    </TableRow>
                </TableBody>
            </Table>
        </div>
    )
}
