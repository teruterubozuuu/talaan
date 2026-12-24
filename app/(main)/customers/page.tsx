import CustomersAction from '@/components/pages/customers/CustomersAction'
import CustomersTable from '@/components/pages/customers/CustomersTable'
import { Button } from '@/components/ui/button'

export default function Customers() {
    return (
        <div className='flex flex-col gap-4'>
            <header>
                <h1 className='font-bold text-xl'>Customers</h1>
                <p className='text-sm text-muted-foreground'>View balances, add customers, and open a customer to record utang or payments</p>
            </header>
            
            <CustomersAction/>

            <CustomersTable/>
        </div>
    )
}
