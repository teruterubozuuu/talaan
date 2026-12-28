
import { Button } from '@/components/ui/button'
import React, { Dispatch, SetStateAction } from 'react'
import AddCustomers from './AddCustomers'
import { Customers } from '@/lib/schema/customers.schema'
import { AddCustomersProps } from '@/utils/types/customers'

export default function CustomersAction({setCustomersList}: AddCustomersProps) {
    return (
        <>
            <div className='flex justify-end'>
               <AddCustomers setCustomersList={setCustomersList}/>
            </div>
        </>
    )
}
