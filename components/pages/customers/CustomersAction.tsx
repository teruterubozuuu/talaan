
import { Button } from '@/components/ui/button'
import React from 'react'
import AddCustomers from './AddCustomers'

export default function CustomersAction() {
    return (
        <>
            <div className='flex justify-end'>
               <AddCustomers/>
            </div>
        </>
    )
}
