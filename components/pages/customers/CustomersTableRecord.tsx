"use client";
import React, { Dispatch, SetStateAction} from 'react'
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table'
import { CircleChevronsUp,CreditCard, NotepadText, Phone, TextAlignJustify } from 'lucide-react'
import { CustomerRow } from '@/lib/schema/customers.schema'
import EditCustomer from './EditCustomer';
import DeleteCustomer from './DeleteCustomer';


type CustomersTableRecordProps = {
    mode: string;
    customersList: CustomerRow[];
    setCustomersList: Dispatch<SetStateAction<CustomerRow[]>>;
}

export default function CustomersTableRecord({ customersList, setCustomersList }: CustomersTableRecordProps) {
    const mode = "table";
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
                                <EditCustomer mode={mode} customersList={customersList} setCustomersList={setCustomersList} customerId={customer.id}/>
                                <DeleteCustomer 
                                    mode={mode}
                                    setCustomersList={setCustomersList}  
                                    customerId={customer.id}
                                />
                            </TableCell>
                        </TableRow>
                    ))
                    }
                </TableBody>
            </Table>
        </div>
    )
}
