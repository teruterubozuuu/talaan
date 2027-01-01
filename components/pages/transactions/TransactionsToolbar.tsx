"use client";
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input'
import { Select, SelectContent, SelectGroup, SelectItem, SelectLabel, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Search } from 'lucide-react';
import React, { useState } from 'react';

const typeItems = [
    { value: "all", label: "All" },
    { value: "purchase", label: "Purchases" },
    { value: "payment", label: "Payments" },
];

export default function TransactionsToolbar() {
    const [type, setType] = useState("all");
    return (
        <div className='flex items-center gap-2 justify-between'>
            <div className='flex items-center gap-2'>
                <div className='relative'>
                    <Input type="search" placeholder='Search customer...' className='pl-8' />
                    <Search className='absolute -translate-y-1/2 top-4 left-2 text-muted-foreground' size={18} />
                </div>
                <Select items={typeItems} value={type} onValueChange={(value) => setType(value ?? "all")}>
                    <SelectTrigger className="cursor-pointer">
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent alignItemWithTrigger={false} align='start'>
                        <SelectGroup>
                            <SelectLabel>Transactions type</SelectLabel>
                            {typeItems.map((item) => (
                                <SelectItem key={item.value} value={item.value} className="cursor-pointer">
                                    {item.label}
                                </SelectItem>
                            ))}
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </div>

            <Button className="cursor-pointer">
                <span className='hidden md:flex'>+ Add Transaction</span>
                 <span className='md:hidden'>+ Add</span>
            </Button>
        </div>
    )
}
