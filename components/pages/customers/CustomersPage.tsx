"use client";
import CustomersAction from '@/components/pages/customers/CustomersAction'
import CustomersTableRecord from '@/components/pages/customers/CustomersTableRecord'
import { Button } from '@/components/ui/button'
import { CustomerRow } from '@/lib/schema/customers.schema';
import { useState } from 'react';
import CustomersCardRecord from './CustomersCardRecord';


export default function CustomersPage({customers}:{customers: CustomerRow[]}) {
      const [customersList, setCustomersList] = useState<CustomerRow[]>(customers);

  return (
            <div className='flex flex-col gap-4'>
            <header>
                <h1 className='font-bold text-xl'>Customers</h1>
                <p className='text-sm text-muted-foreground'>View balances, add customers, and open a customer to record utang or payments</p>
            </header>
            
            <CustomersAction setCustomersList={setCustomersList}/>
            
            <CustomersTableRecord customersList={customersList} setCustomersList={setCustomersList}/>

            <CustomersCardRecord customersList={customersList} setCustomersList={setCustomersList}/>
        </div>
  )
}
