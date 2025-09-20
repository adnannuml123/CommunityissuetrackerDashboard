import React from 'react'
import { Logout } from '../../../assets/CustomIcons'

const Header = () => {
    return (
        <header className='w-full flex items-center justify-between gap-5'>
            <h2 className='text-3xl md:text-4xl lg:text-5xl font-semibold'>Dashboard</h2>
            <span className='flex h-[33px] w-[33px] p-1.5 rounded-md bg-primary-500 fill-white'><Logout /></span>
        </header>
    )
}

export default Header