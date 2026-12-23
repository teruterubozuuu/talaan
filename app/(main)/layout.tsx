import SidebarComponent from '@/components/Sidebar'
import React from 'react'

export default function MainLayout({children}:{children: React.ReactNode}) {
  return (
    <div className='flex'>
        <SidebarComponent/>
        <main className='p-2'>
            {children}
        </main>
    </div>
  )
}
