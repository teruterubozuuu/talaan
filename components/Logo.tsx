import React from 'react'

export default function Logo() {
  return (
    <div className='flex'>
        <div className='w-2 h-10 bg-primary mr-1'></div>
        <div className='relative'>
            <h1 className='font-heading font-bold text-4xl'>TALAAN</h1>
            <div className='w-35 h-2 absolute bg-highlight'></div>
        </div>    
    </div>
  )
}
