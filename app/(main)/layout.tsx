import SidebarComponent from '@/components/Sidebar'
import React from 'react'

export default function MainLayout({children}:{children: React.ReactNode}) {
  return (
    <div className='flex w-full'>
        <SidebarComponent/>
        <main className='flex-2 p-5'>
            {children}
        </main>
    </div>
  )
}
