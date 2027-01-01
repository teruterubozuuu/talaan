import React from 'react'
import TransactionsTable from './TransactionsTable'
import TransactionsToolbar from './TransactionsToolbar'

export default function TransactionsPage() {
    return (
        <div className='flex flex-col gap-4'>
            <header>
                <h1 className='font-bold text-xl'>Transactions</h1>
                <p className='text-sm text-muted-foreground'>A complete record of all credit purchases and payments in your store</p>
            </header>

            <TransactionsToolbar/>

            <TransactionsTable/>
        </div>
    )
}
