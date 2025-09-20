import React from 'react'
import { Logout } from '../../../assets/CustomIcons'

const Header = () => {
    return (
        <header className='w-full flex items-center justify-between gap-5'>
            <h2 className='text-3xl font-semibold'>Dashboard</h2>
            <span className='flex h-[30px] w-[30px] p-1.5 rounded-md bg-primary-500 fill-white'><Logout /></span>
        </header>
    )
}

export default Header