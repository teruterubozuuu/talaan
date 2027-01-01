import { Table, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { Calendar, CreditCard, Filter, NotepadText, TextAlignCenter, User } from 'lucide-react'
import React from 'react'

export default function TransactionsTable() {
    const tableHead = [
        { id: "date", label: "Date", icon: <Calendar size={18}/> },
        { id: "customer", label: "Customer", icon: <User size={18}/> },
        { id: "type", label: "Type", icon: <Filter size={18}/> },
        { id: "details", label: "Details", icon: <TextAlignCenter size={18}/> },
        { id: "amount", label: "Amount", icon: <CreditCard size={18}/> },
        { id: "notes", label: "Notes", icon: <NotepadText size={18}/> }
    ]
    return (
        <div className='overflow-hidden border rounded-lg md:flex hidden'>
            <Table>
                <TableHeader className='bg-muted sticky top-0 z-10'>                
                <TableRow>
                    {tableHead.map((head) => (
                        <TableHead key={head.id} ><span className='flex items-center gap-2'>{head.icon} {head.label}</span></TableHead>
                    ))}
                </TableRow>
                </TableHeader>
            </Table>
        </div>
    )
}
