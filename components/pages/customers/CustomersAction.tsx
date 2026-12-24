
import { Button } from '@/components/ui/button'
import React from 'react'
import AddCustomersDialog from './AddCustomersDialog'

export default function CustomersAction() {
    return (
        <>
            <div className='flex justify-end'>
               <AddCustomersDialog/>
            </div>
        </>
    )
}
