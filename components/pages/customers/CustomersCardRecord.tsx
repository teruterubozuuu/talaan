"use client";
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from '@/components/ui/dropdown-menu'
import { CustomerRow } from '@/lib/schema/customers.schema'
import { Ellipsis, PenSquare, PhoneIcon, TrashIcon } from 'lucide-react'
import { Dispatch, SetStateAction, useState } from 'react'
import EditCustomer from './EditCustomer'
import DeleteCustomer from './DeleteCustomer'

type CustomerCardRecordProps = {
  customersList: CustomerRow[];
  setCustomersList: Dispatch<SetStateAction<CustomerRow[]>>;
}

export default function CustomersCardRecord({ customersList, setCustomersList }: CustomerCardRecordProps) {
  const mode = "card";
  const [editingId, setEditingId] = useState<string | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);

  return (
    <div className='md:hidden flex flex-col gap-3'>
      {customersList.map((customer) => (
        <Card key={customer.id}>
          <CardHeader className='flex items-center justify-between'>
            <CardTitle className='text-lg'>{customer.name}</CardTitle>
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="ghost" />}>
                <Ellipsis />
              </DropdownMenuTrigger>
              <DropdownMenuContent>
                <DropdownMenuItem onClick={() => setEditingId(customer.id)} className="flex gap-2 items-center p-3">
                  <PenSquare /> Edit
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setDeletingId(customer.id)} className="flex gap-2 items-center p-3">
                  <TrashIcon /> Delete
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <EditCustomer 
              mode={mode} 
              open={editingId === customer.id}
              onOpenChange={(open) => setEditingId(open ? customer.id : null)} 
              customersList={customersList} 
              setCustomersList={setCustomersList} 
              customerId={customer.id} 
            />
            <DeleteCustomer 
              mode={mode} 
              open={deletingId === customer.id}
              onOpenChange={(open) => setDeletingId(open ? customer.id : null)}  
              customerId={customer.id}
              setCustomersList={setCustomersList} 
            />
          </CardHeader>
          <CardContent className='space-y-2'>
            <p className='flex text-muted-foreground items-center gap-1'><PhoneIcon size={15} /> {customer.mobile_number}</p>
            <p className='text-muted-foreground'>{customer.notes}</p>
            <p className='text-xl font-bold'>Php {customer.balance.toFixed(2)}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
